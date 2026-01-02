import { Lead } from "../types";
import { demoLeads } from "./demoData";

const STORAGE_KEY = "leads";

export const loadLeads = (): Lead[] => {
  const raw = localStorage.getItem("leads");

  if (!raw) {
    localStorage.setItem("leads", JSON.stringify(demoLeads));
    return demoLeads;
  }

  return JSON.parse(raw);
};

export const saveLeads = (leads: Lead[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
};
