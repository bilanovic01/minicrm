import { Lead, HistoryEntry } from "../types";

export const createHistory = (
  original: Lead,
  updated: Lead
): HistoryEntry[] => {
  const changes: HistoryEntry[] = [];

  const fields: (keyof Lead)[] = [
    "name",
    "company",
    "email",
    "value",
    "status",
    "notes",
  ];

  fields.forEach(field => {
    if (original[field] !== updated[field]) {
      changes.push({
        date: new Date().toISOString(),
        field,
        oldValue: String(original[field] ?? ""),
        newValue: String(updated[field] ?? ""),
      });
    }
  });

  return changes;
};
