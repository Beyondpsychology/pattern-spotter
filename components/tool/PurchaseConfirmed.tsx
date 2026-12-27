export default function PurchaseConfirmed({
  email,
  onStart,
}: {
  email: string;
  onStart: () => void;
}) {
  return (
    <div className="text-center">
      <p className="eyebrow text-base mb-3">You&apos;re in</p>
      <h1 className="font-display text-3xl mb-4 leading-tight">Thanks for your purchase!</h1>
      <div className="divider" />
      <p className="text-dark/80 leading-relaxed mb-10 max-w-[480px] mx-auto">
        Your reading is paid for and waiting. You can start the five
        questions right now, or come back whenever you&apos;re ready, today,
        tonight, or next week. We&apos;ve also sent a link to {email} so you
        can jump straight back in.
      </p>

      <button type="button" onClick={onStart} className="btn-primary sm:w-auto px-8">
        Start my reading now
      </button>
    </div>
  );
}
