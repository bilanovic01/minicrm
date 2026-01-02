import { Lead, LeadStatus } from "../types";

const STATUSES: LeadStatus[] = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "WON",
  "LOST",
];

type Props = {
  leads: Lead[];
  onChange: (leads: Lead[]) => void;
  onSelect: (lead: Lead) => void;
};

export const LeadsBoard = ({ leads, onChange, onSelect }: Props) => {
  const moveLead = (id: string, status: LeadStatus) => {
    const updated = leads.map(l =>
      l.id === id
        ? {
            ...l,
            status,
            updatedAt: new Date().toISOString(),
            history: [
              ...l.history,
              {
                date: new Date().toISOString(),
                field: "status",
                oldValue: l.status,
                newValue: status,
              },
            ],
          }
        : l
    );

    onChange(updated);
  };

  return (
    <div style={{ display: "flex", gap: 16 }}>
      {STATUSES.map(status => (
        <div key={status} style={{ width: 220 }}>
          <h3>{status}</h3>

          {leads
            .filter(l => l.status === status)
            .map(lead => (
              <div
                key={lead.id}
                style={{
                  border: "1px solid #ccc",
                  padding: 8,
                  marginBottom: 8,
                  cursor: "pointer",
                }}
                onClick={() => onSelect(lead)}
              >
                <strong>{lead.name}</strong>
                <div>{lead.company}</div>
                <div>€ {lead.value}</div>

                <select
                  value={lead.status}
                  onChange={e =>
                    moveLead(lead.id, e.target.value as LeadStatus)
                  }
                >
                  {STATUSES.map(s => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            ))}
        </div>
      ))}
    </div>
  );
};
