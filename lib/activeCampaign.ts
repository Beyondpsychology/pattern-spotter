import type { Currency } from "@/lib/currency";

const TAG_NAME = "patternspotter";
const LIST_NAME = "Pattern Spotter";
const READING_URL_FIELD_TITLE = "Pattern Spotter Reading URL";
const START_URL_FIELD_TITLE = "Pattern Spotter Start URL";
const SALE_NOTIFICATION_FIELD_TITLE = "Pattern Spotter New Sale";
const RECOMMENDED_PRODUCTS_FIELD_TITLE = "Pattern Spotter Recommended Products";
const PATTERN_TAG_PREFIX = "pattern-";
const REVIEW_NOTIFICATION_FIELD_TITLE = "Pattern Spotter New Review";
const ABANDONED_TAG_NAME = "abandoned-before-payment";
const MEMBER_TAG_NAME = "pattern-spotter-member";

function getConfig() {
  const apiUrl = process.env.ACTIVECAMPAIGN_API_URL;
  const apiKey = process.env.ACTIVECAMPAIGN_API_KEY;
  if (!apiUrl || !apiKey) return null;
  return { apiUrl: apiUrl.replace(/\/+$/, ""), apiKey };
}

async function acFetch(
  config: { apiUrl: string; apiKey: string },
  path: string,
  init?: RequestInit
) {
  const res = await fetch(`${config.apiUrl}${path}`, {
    ...init,
    headers: {
      "Api-Token": config.apiKey,
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(
      `ActiveCampaign ${path} failed: ${res.status} ${JSON.stringify(data)}`
    );
  }
  return data;
}

async function syncContact(
  config: { apiUrl: string; apiKey: string },
  email: string,
  firstName?: string
) {
  const data = await acFetch(config, "/api/3/contact/sync", {
    method: "POST",
    body: JSON.stringify({
      contact: { email, ...(firstName ? { firstName } : {}) },
    }),
  });
  return data.contact.id as string;
}

async function getOrCreateTagId(config: { apiUrl: string; apiKey: string }, tagName: string) {
  const search = await acFetch(
    config,
    `/api/3/tags?search=${encodeURIComponent(tagName)}`
  );
  const existing = search.tags?.find((t: { tag: string }) => t.tag === tagName);
  if (existing) return existing.id as string;

  const created = await acFetch(config, "/api/3/tags", {
    method: "POST",
    body: JSON.stringify({ tag: { tag: tagName, tagType: "contact", description: "" } }),
  });
  return created.tag.id as string;
}

async function getListId(config: { apiUrl: string; apiKey: string }, listName: string) {
  const search = await acFetch(
    config,
    `/api/3/lists?filters[name]=${encodeURIComponent(listName)}`
  );
  const list = search.lists?.[0];
  return list ? (list.id as string) : null;
}

async function addContactTag(
  config: { apiUrl: string; apiKey: string },
  contactId: string,
  tagId: string
) {
  await acFetch(config, "/api/3/contactTags", {
    method: "POST",
    body: JSON.stringify({ contactTag: { contact: contactId, tag: tagId } }),
  });
}

async function findContactTagId(
  config: { apiUrl: string; apiKey: string },
  contactId: string,
  tagId: string
) {
  const data = await acFetch(config, `/api/3/contacts/${contactId}/contactTags`);
  const match = data.contactTags?.find((ct: { tag: string }) => ct.tag === tagId);
  return match ? (match.id as string) : null;
}

async function removeContactTag(
  config: { apiUrl: string; apiKey: string },
  contactId: string,
  tagId: string
) {
  const contactTagId = await findContactTagId(config, contactId, tagId);
  if (!contactTagId) return;
  await acFetch(config, `/api/3/contactTags/${contactTagId}`, { method: "DELETE" });
}

async function addContactToList(
  config: { apiUrl: string; apiKey: string },
  contactId: string,
  listId: string
) {
  await acFetch(config, "/api/3/contactLists", {
    method: "POST",
    body: JSON.stringify({
      contactList: { list: listId, contact: contactId, status: 1 },
    }),
  });
}

async function getFieldId(config: { apiUrl: string; apiKey: string }, fieldTitle: string) {
  const data = await acFetch(config, "/api/3/fields?limit=100");
  const field = data.fields?.find((f: { title: string }) => f.title === fieldTitle);
  return field ? (field.id as string) : null;
}

async function setContactFieldValue(
  config: { apiUrl: string; apiKey: string },
  contactId: string,
  fieldId: string,
  value: string
) {
  const existing = await acFetch(config, `/api/3/contacts/${contactId}/fieldValues`);
  const existingValue = existing.fieldValues?.find(
    (fv: { field: string }) => fv.field === fieldId
  );

  if (existingValue) {
    await acFetch(config, `/api/3/fieldValues/${existingValue.id}`, {
      method: "PUT",
      body: JSON.stringify({ fieldValue: { contact: contactId, field: fieldId, value } }),
    });
  } else {
    await acFetch(config, "/api/3/fieldValues", {
      method: "POST",
      body: JSON.stringify({ fieldValue: { contact: contactId, field: fieldId, value } }),
    });
  }
}

/**
 * Pushes the signed PDF download URL into the "Pattern Spotter Reading URL"
 * custom field on the contact. An ActiveCampaign automation (set up in the
 * AC dashboard, triggered on this field changing) is what actually sends the
 * email — this function only supplies the data for that automation to use.
 * Never throws: a failure here should never block the on-screen reading.
 */
export async function sendReadingPdfLink(email: string, pdfUrl: string): Promise<void> {
  const config = getConfig();
  if (!config) {
    console.error("ActiveCampaign PDF link sync skipped: missing env vars");
    return;
  }

  try {
    const contactId = await syncContact(config, email);
    const fieldId = await getFieldId(config, READING_URL_FIELD_TITLE);

    if (!fieldId) {
      console.error(
        `ActiveCampaign field "${READING_URL_FIELD_TITLE}" not found. Create it in ActiveCampaign first.`
      );
      return;
    }

    await setContactFieldValue(config, contactId, fieldId, pdfUrl);
  } catch (err) {
    console.error("ActiveCampaign PDF link sync failed", err);
  }
}

/**
 * Pushes a link straight back into the tool (email and name already
 * prefilled, credits already waiting) into the "Pattern Spotter Start URL"
 * custom field on the contact, right after a purchase completes. An
 * ActiveCampaign automation (set up in the AC dashboard, triggered on this
 * field changing) is what actually sends the purchase-confirmation email —
 * this function only supplies the data for that automation to use. The URL
 * carries the Stripe checkout session id as a trailing param purely to make
 * each purchase's value unique, since AC's "field changed" trigger doesn't
 * fire when a field is set to the same value it already had (e.g. a second
 * purchase by the same person with the same email/name).
 * Never throws: a failure here should never block the purchase flow.
 */
export async function sendPurchaseStartLink(
  email: string,
  name: string,
  startUrl: string
): Promise<void> {
  const config = getConfig();
  if (!config) {
    console.error("ActiveCampaign purchase start link sync skipped: missing env vars");
    return;
  }

  try {
    const contactId = await syncContact(config, email, name);
    const fieldId = await getFieldId(config, START_URL_FIELD_TITLE);

    if (!fieldId) {
      console.error(
        `ActiveCampaign field "${START_URL_FIELD_TITLE}" not found. Create it in ActiveCampaign first.`
      );
      return;
    }

    await setContactFieldValue(config, contactId, fieldId, startUrl);
  } catch (err) {
    console.error("ActiveCampaign purchase start link sync failed", err);
  }
}

function slugifyPattern(label: string): string {
  return (
    PATTERN_TAG_PREFIX +
    label
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
  );
}

/**
 * Tags the contact with the pattern named in their reading (e.g.
 * "pattern-perfectionism-and-overachievement"), so the ActiveCampaign list
 * can later be segmented by pattern, and pushes the recommended product
 * names into the "Pattern Spotter Recommended Products" custom field. Tags
 * are created automatically on first use; the field must already exist in
 * ActiveCampaign. Never throws: a failure here should never block the
 * on-screen reading.
 */
export async function logReadingTopic(
  email: string,
  patternLabel: string,
  sessionNames: string[]
): Promise<void> {
  const config = getConfig();
  if (!config) {
    console.error("Reading topic sync skipped: missing env vars");
    return;
  }
  if (!patternLabel && sessionNames.length === 0) return;

  try {
    const contactId = await syncContact(config, email);

    if (patternLabel) {
      const tagId = await getOrCreateTagId(config, slugifyPattern(patternLabel));
      await addContactTag(config, contactId, tagId);
    }

    if (sessionNames.length > 0) {
      const fieldId = await getFieldId(config, RECOMMENDED_PRODUCTS_FIELD_TITLE);
      if (!fieldId) {
        console.error(
          `ActiveCampaign field "${RECOMMENDED_PRODUCTS_FIELD_TITLE}" not found. Create it in ActiveCampaign first.`
        );
      } else {
        await setContactFieldValue(config, contactId, fieldId, sessionNames.join(", "));
      }
    }
  } catch (err) {
    console.error("Reading topic sync failed", err);
  }
}

/**
 * Tags a contact "abandoned-before-payment": they left their email but have
 * never completed a paid reading. Build an ActiveCampaign automation on
 * "tag added: abandoned-before-payment" (with a wait step, then a check that
 * the tag is still present) to follow up with people who never converted.
 * Never throws: a failure here should never block the email gate.
 */
export async function tagAbandonedBeforePayment(
  email: string,
  firstName?: string
): Promise<void> {
  const config = getConfig();
  if (!config) {
    console.error("Abandoned-before-payment tag skipped: missing env vars");
    return;
  }

  try {
    const contactId = await syncContact(config, email, firstName);
    const tagId = await getOrCreateTagId(config, ABANDONED_TAG_NAME);
    await addContactTag(config, contactId, tagId);
  } catch (err) {
    console.error("Abandoned-before-payment tag failed", err);
  }
}

/**
 * Tags a contact "pattern-spotter-member": they got a reading for free via
 * the membership link from the WordPress site, not by paying or using a
 * free-tier reading. Lets the list be segmented separately from regular
 * (paying or free-tier) visitors. Tags are created automatically on first
 * use. Never throws: a failure here should never block a member's reading.
 */
export async function tagMember(email: string, firstName?: string): Promise<void> {
  const config = getConfig();
  if (!config) {
    console.error("Member tag skipped: missing env vars");
    return;
  }

  try {
    const contactId = await syncContact(config, email, firstName);
    const tagId = await getOrCreateTagId(config, MEMBER_TAG_NAME);
    await addContactTag(config, contactId, tagId);
  } catch (err) {
    console.error("Member tag failed", err);
  }
}

/**
 * Removes the "abandoned-before-payment" tag once a contact has actually
 * completed a paid reading, so the segment only ever contains people who
 * genuinely never converted. Never throws.
 */
export async function clearAbandonedBeforePayment(email: string): Promise<void> {
  const config = getConfig();
  if (!config) {
    console.error("Clearing abandoned-before-payment tag skipped: missing env vars");
    return;
  }

  try {
    const contactId = await syncContact(config, email);
    const tagId = await getOrCreateTagId(config, ABANDONED_TAG_NAME);
    await removeContactTag(config, contactId, tagId);
  } catch (err) {
    console.error("Clearing abandoned-before-payment tag failed", err);
  }
}

/**
 * Pushes a "buyer bought N readings" string into the "Pattern Spotter New
 * Sale" custom field on the owner's own ActiveCampaign contact (identified
 * by SALE_NOTIFICATION_EMAIL). An ActiveCampaign automation (set up in the
 * AC dashboard, triggered on this field changing) is what actually emails
 * the owner — this function only supplies the data. The value includes a
 * timestamp so it's always different, since AC's "field changed" trigger
 * doesn't fire when a field is set to the same value it already had.
 * Never throws: a failure here should never block the purchase flow.
 */
export async function notifyNewSale(
  buyerEmail: string,
  credits: number,
  priceMajor: number,
  currency: Currency = "eur"
): Promise<void> {
  const config = getConfig();
  const ownerEmail = process.env.SALE_NOTIFICATION_EMAIL;
  if (!config || !ownerEmail) {
    console.error("New sale notification skipped: missing env vars");
    return;
  }

  try {
    const contactId = await syncContact(config, ownerEmail);
    const fieldId = await getFieldId(config, SALE_NOTIFICATION_FIELD_TITLE);

    if (!fieldId) {
      console.error(
        `ActiveCampaign field "${SALE_NOTIFICATION_FIELD_TITLE}" not found. Create it in ActiveCampaign first.`
      );
      return;
    }

    const symbol = currency === "usd" ? "$" : "€";
    const value = `${buyerEmail} bought ${credits} reading${credits === 1 ? "" : "s"} (${symbol}${priceMajor.toFixed(2)}) at ${new Date().toISOString()}`;
    await setContactFieldValue(config, contactId, fieldId, value);
  } catch (err) {
    console.error("New sale notification failed", err);
  }
}

/**
 * Pushes a "name/email left a N-star review: ..." string into the "Pattern
 * Spotter New Review" custom field on the owner's own ActiveCampaign contact
 * (identified by SALE_NOTIFICATION_EMAIL, reused here as "the owner's own
 * notification inbox" rather than something sale-specific). Same
 * field-changed-triggers-an-automation pattern as notifyNewSale — the
 * timestamp keeps every value unique so the automation fires every time.
 * Never throws: a failure here should never block someone's review from
 * being saved.
 */
export async function notifyNewReview(
  reviewerName: string,
  reviewerEmail: string,
  rating: number,
  reviewText: string
): Promise<void> {
  const config = getConfig();
  const ownerEmail = process.env.SALE_NOTIFICATION_EMAIL;
  if (!config || !ownerEmail) {
    console.error("New review notification skipped: missing env vars");
    return;
  }

  try {
    const contactId = await syncContact(config, ownerEmail);
    const fieldId = await getFieldId(config, REVIEW_NOTIFICATION_FIELD_TITLE);

    if (!fieldId) {
      console.error(
        `ActiveCampaign field "${REVIEW_NOTIFICATION_FIELD_TITLE}" not found. Create it in ActiveCampaign first.`
      );
      return;
    }

    const who = reviewerName ? `${reviewerName} (${reviewerEmail})` : reviewerEmail;
    const value = `${who} left a ${rating}-star review at ${new Date().toISOString()}: "${reviewText}"`;
    await setContactFieldValue(config, contactId, fieldId, value);
  } catch (err) {
    console.error("New review notification failed", err);
  }
}

/**
 * Creates/updates the contact in ActiveCampaign, tags it "patternspotter",
 * and adds it to the "Pattern Spotter" list. The list must already exist in
 * ActiveCampaign (created via the AC dashboard); the tag is created
 * automatically on first use if it doesn't exist yet.
 *
 * Never throws: this is a best-effort side effect of the email gate, a
 * failure here should never block someone from using the tool.
 */
export async function syncToActiveCampaign(email: string, firstName?: string): Promise<void> {
  const config = getConfig();
  if (!config) {
    console.error("ActiveCampaign sync skipped: missing env vars");
    return;
  }

  try {
    const contactId = await syncContact(config, email, firstName);
    const tagId = await getOrCreateTagId(config, TAG_NAME);
    await addContactTag(config, contactId, tagId);

    const listId = await getListId(config, LIST_NAME);
    if (listId) {
      await addContactToList(config, contactId, listId);
    } else {
      console.error(
        `ActiveCampaign list "${LIST_NAME}" not found, skipping list add. Create it in ActiveCampaign first.`
      );
    }
  } catch (err) {
    console.error("ActiveCampaign sync failed", err);
  }
}
