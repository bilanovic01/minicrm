export type LeadStatus =
  | "NEW"
  | "CONTACTED"
  | "QUALIFIED"
  | "WON"
  | "LOST";

export type HistoryEntry = {
  date: string;
  field: string;
  oldValue: string;
  newValue: string;
};

export type Lead = {
  id: string;
  name: string;
  company: string;
  email?: string;
  value: number;
  status: LeadStatus;
  tags: string[];
  notes: string;
  updatedAt: string;
  history: HistoryEntry[];
};
