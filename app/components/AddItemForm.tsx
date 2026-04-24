"use client";

import { useState } from "react";
import { CurrencyItem, CurrencyType } from "../types";

interface AddItemFormProps {
  onAdd: (item: CurrencyItem) => void;
  onCancel: () => void;
}

const currencyTypes: { value: CurrencyType; label: string }[] = [
  { value: "medical", label: "Medical Certificate" },
  { value: "bfr", label: "Biennial Flight Review (BFR)" },
  { value: "ipc", label: "Instrument Proficiency Check (IPC)" },
  { value: "flight_review", label: "Flight Review" },
  { value: "insurance", label: "Insurance" },
  { value: "renter_checkout", label: "Renter Checkout" },
];

export default function AddItemForm({ onAdd, onCancel }: AddItemFormProps) {
  const [name, setName] = useState("");
  const [type, setType] = useState<CurrencyType>("medical");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const item: CurrencyItem = {
      id: crypto.randomUUID(),
      name: name || `${currencyTypes.find((t) => t.value === type)?.label}`,
      type,
      expirationDate: date,
      notes: notes || undefined,
    };
    onAdd(item);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-[#1e293b] p-6 rounded-lg w-full max-w-md border border-slate-700"
      >
        <h2 className="text-xl font-semibold mb-4 text-[#0ea5e9]">Add Currency Item</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1">Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as CurrencyType)}
              className="w-full bg-slate-800 border border-slate-600 rounded px-3 py-2 text-white focus:outline-none focus:border-[#0ea5e9]"
            >
              {currencyTypes.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm text-slate-400 mb-1">Name (optional)</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Dr. Smith's Office"
              className="w-full bg-slate-800 border border-slate-600 rounded px-3 py-2 text-white focus:outline-none focus:border-[#0ea5e9]"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-400 mb-1">Expiration Date *</label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-slate-800 border border-slate-600 rounded px-3 py-2 text-white focus:outline-none focus:border-[#0ea5e9]"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-400 mb-1">Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any additional details..."
              rows={3}
              className="w-full bg-slate-800 border border-slate-600 rounded px-3 py-2 text-white focus:outline-none focus:border-[#0ea5e9]"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            type="submit"
            className="flex-1 bg-[#0ea5e9] hover:bg-sky-400 text-white py-2 rounded font-medium transition-colors"
          >
            Add Item
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-2 rounded font-medium transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
