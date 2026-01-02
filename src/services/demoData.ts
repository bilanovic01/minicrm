import { Lead } from "../types";

export const demoLeads: Lead[] = [
  {
    id: "1",
    name: "John Doe",
    company: "Acme Corp",
    email: "john@acme.com",
    value: 1200,
    status: "NEW",
    tags: ["hot"],
    notes: "",
    updatedAt: new Date().toISOString(),
    history: [],
  },
  {
    id: "2",
    name: "Jane Smith",
    company: "Globex",
    email: "jane@globex.com",
    value: 3000,
    status: "CONTACTED",
    tags: ["enterprise"],
    notes: "",
    updatedAt: new Date().toISOString(),
    history: [],
  },
];
