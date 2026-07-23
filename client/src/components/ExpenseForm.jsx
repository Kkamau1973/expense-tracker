import { useState } from "react";

const CATEGORIES = [
  "Food",
  "Transport",
  "Housing",
  "Utilities",
  "Entertainment",
  "Health",
  "Shopping",
  "Other",
];

const emptyForm = {
  description: "",
  amount: "",
  category: "Other",
  date: new Date().toISOString().slice(0, 10),
  notes: "",
};

const ExpenseForm = ({ onSubmit, initial, onCancel }) => {
  const [form, setForm] = useState(initial || emptyForm);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, amount: parseFloat(form.amount) });
    if (!initial) setForm(emptyForm);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-ink-950/15 bg-white/60 p-5 mb-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
    >
      <div className="sm:col-span-2">
        <label className="block text-xs font-mono uppercase tracking-widest text-ink-700 mb-1">
          Description
        </label>
        <input
          name="description"
          value={form.description}
          onChange={handleChange}
          required
          placeholder="Groceries at the market"
          className="w-full border border-ink-950/20 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-copper-500"
        />
      </div>

      <div>
        <label className="block text-xs font-mono uppercase tracking-widest text-ink-700 mb-1">
          Amount ($)
        </label>
        <input
          name="amount"
          type="number"
          step="0.01"
          min="0"
          value={form.amount}
          onChange={handleChange}
          required
          className="w-full border border-ink-950/20 bg-white px-3 py-2 font-mono focus:outline-none focus:ring-2 focus:ring-copper-500"
        />
      </div>

      <div>
        <label className="block text-xs font-mono uppercase tracking-widest text-ink-700 mb-1">
          Category
        </label>
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="w-full border border-ink-950/20 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-copper-500"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-mono uppercase tracking-widest text-ink-700 mb-1">
          Date
        </label>
        <input
          name="date"
          type="date"
          value={form.date?.slice(0, 10)}
          onChange={handleChange}
          className="w-full border border-ink-950/20 bg-white px-3 py-2 font-mono focus:outline-none focus:ring-2 focus:ring-copper-500"
        />
      </div>

      <div>
        <label className="block text-xs font-mono uppercase tracking-widest text-ink-700 mb-1">
          Notes (optional)
        </label>
        <input
          name="notes"
          value={form.notes}
          onChange={handleChange}
          className="w-full border border-ink-950/20 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-copper-500"
        />
      </div>

      <div className="sm:col-span-2 flex gap-3 pt-2">
        <button
          type="submit"
          className="bg-ink-950 text-bone-50 px-4 py-2 hover:bg-ink-800 transition-colors"
        >
          {initial ? "Save changes" : "Add expense"}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="border border-ink-950/30 px-4 py-2 hover:bg-ink-950/5 transition-colors"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default ExpenseForm;
