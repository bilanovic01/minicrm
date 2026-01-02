import { useEffect, useState } from "react";
import { Lead } from "../types";
import { formatDate } from "../util/formatDate";
import { createHistory } from "../util/createHistory";

type Props = {
  lead: Lead;
  leads: Lead[];
  isNew: boolean;
  onSave: (leads: Lead[]) => void;
  onClose: () => void;
};


export const LeadDetail = ({ lead, leads, onSave, onClose }: Props) => {
  const [form, setForm] = useState(lead);
  const [error, setError] = useState("");

  useEffect(() => {
        setForm(lead);
        setError("");
    }, [lead]);

  const isNew = !leads.find(l => l.id === lead.id);

  const validate = () => {
    if (!form.name || !form.company) return "Meno a firma sú povinné";
    if (form.value < 0) return "Hodnota musí byť ≥ 0";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email))
      return "Neplatný email";
    return "";
  };

const save = () => {
  const err = validate();
  if (err) {
    setError(err);
    return;
  }

  let updatedLeads;

  if (isNew) {
    updatedLeads = [
      ...leads,
      {
        ...form,
        updatedAt: new Date().toISOString(),
        history: [
          {
            date: new Date().toISOString(),
            field: "created",
            oldValue: "",
            newValue: "Lead created",
          },
        ],
      },
    ];
  } else {
    updatedLeads = leads.map(l => {
      if (l.id !== lead.id) return l;

      const historyChanges = createHistory(l, form);

      return {
        ...form,
        updatedAt: new Date().toISOString(),
        history: [...l.history, ...historyChanges],
      };
    });
  }

  onSave(updatedLeads);
  onClose();
};



  return (
    <div style={{ border: "1px solid #000", padding: 16, marginTop: 24 }}>
      <h2>{isNew ? "New lead" : "Detail leadu"}</h2>

      {error && <div style={{ color: "red" }}>{error}</div>}

      <input
        placeholder="Meno"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Firma"
        value={form.company}
        onChange={e => setForm({ ...form, company: e.target.value })}
      />
      <input
        placeholder="Email"
        value={form.email || ""}
        onChange={e => setForm({ ...form, email: e.target.value })}
      />
      <input
        type="number"
        value={form.value}
        onChange={e => setForm({ ...form, value: Number(e.target.value) })}
      />

      <textarea
        placeholder="Poznámky"
        value={form.notes}
        onChange={e => setForm({ ...form, notes: e.target.value })}
      />

      <h4>História zmien</h4>
      <ul>
        {lead.history.map((h, i) => (
            <li key={i}>
                <strong>{formatDate(h.date)}</strong> – {h.field}:{" "}
                {h.oldValue} → {h.newValue}
            </li>

        ))}
      </ul>

      <button onClick={save}>Uložiť</button>
      <button onClick={onClose}>Zavrieť</button>
    </div>
  );
};
