import { useEffect, useState } from "react";
import { Lead } from "./types";
import { loadLeads, saveLeads } from "./services/leadStorage";
import { LeadsBoard } from "./components/LeadBoards";
import { LeadDetail } from "./components/LeadDetail";
import { createEmptyLead } from "./util/createEmptyLead";

export default function App() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    if (!selectedLead) return;

    const updated = leads.find(l => l.id === selectedLead.id);
    if (updated) {
      setSelectedLead(updated);
    }
  }, [leads]);


  useEffect(() => {
    setLeads(loadLeads());
  }, []);

  const updateLeads = (updated: Lead[]) => {
    setLeads(updated);
    saveLeads(updated);
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Mini CRM – Leads Board</h1>

      <button
        onClick={() => {
          const newLead = createEmptyLead();
          setSelectedLead(newLead);
          setIsCreating(true);
        }}
      >
        + Add lead
      </button>

      <LeadsBoard
        leads={leads}
        onSelect={(lead) => {
          setSelectedLead(lead);
          setIsCreating(false);
        }}
        onChange={updateLeads}
      />

      {selectedLead && (
        <LeadDetail
          lead={selectedLead}
          leads={leads}
          isNew={isCreating}
          onClose={() => setSelectedLead(null)}
          onSave={updateLeads}
        />
      )}
    </div>
  );
}
