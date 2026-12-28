export interface Answers {
  situation: string;
  story: string;
  origin: string;
  want: string;
  triedAlready: string;
}

export interface SessionRec {
  name: string;
  url: string;
}

export interface ReadingSectionData {
  heading: string;
  body: string;
}

export interface ReadingResultData {
  sections: ReadingSectionData[];
  sessions: SessionRec[];
  toolkit: SessionRec | null;
}

export type Stage =
  | "email"
  | "already-used"
  | "buy-access"
  | "redirecting-checkout"
  | "resuming-purchase"
  | "questions"
  | "loading-hypotheses"
  | "hypotheses"
  | "loading-reading"
  | "reading";
