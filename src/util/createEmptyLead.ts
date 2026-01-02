import { Lead } from "../types";

export const createEmptyLead = (): Lead => ({
  id: crypto.randomUUID(),
  name: "",
  company: "",
  email: "",
  value: 0,
  status: "NEW",
  tags: [],
  notes: "",
  updatedAt: new Date().toISOString(),
  history: [],
});
