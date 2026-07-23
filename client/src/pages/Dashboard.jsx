import { useEffect, useState } from "react";
import api from "../api/axios.js";
import SummaryCards from "../components/SummaryCards.jsx";
import CategoryChart from "../components/CategoryChart.jsx";
import ExpenseForm from "../components/ExpenseForm.jsx";
import ExpenseItem from "../components/ExpenseItem.jsx";

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState(null);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState("");

  const loadData = async () => {
    setLoading(true);
    const params = filterCategory ? { category: filterCategory } : {};
    const [expRes, summaryRes] = await Promise.all([
      api.get("/expenses", { params }),
      api.get("/expenses/summary"),
    ]);
    setExpenses(expRes.data);
    setSummary(summaryRes.data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterCategory]);

  const handleCreate = async (payload) => {
    await api.post("/expenses", payload);
    loadData();
  };

  const handleUpdate = async (payload) => {
    await api.put(`/expenses/${editing._id}`, payload);
    setEditing(null);
    loadData();
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this expense?")) return;
    await api.delete(`/expenses/${id}`);
    loadData();
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h2 className="font-serif text-2xl font-semibold">Your ledger</h2>
        <p className="text-sm text-ink-700 font-mono">
          Track every expense, see where it's going.
        </p>
      </div>

      <SummaryCards summary={summary} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <ExpenseForm
            key={editing?._id || "new"}
            initial={editing}
            onSubmit={editing ? handleUpdate : handleCreate}
            onCancel={editing ? () => setEditing(null) : null}
          />

          <div className="flex items-center justify-between mb-2">
            <h3 className="font-serif text-lg font-semibold">Entries</h3>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="text-xs font-mono border border-ink-950/20 px-2 py-1 bg-white"
            >
              <option value="">All categories</option>
              {["Food", "Transport", "Housing", "Utilities", "Entertainment", "Health", "Shopping", "Other"].map(
                (c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                )
              )}
            </select>
          </div>

          {loading ? (
            <p className="text-sm font-mono text-ink-700">Loading…</p>
          ) : expenses.length === 0 ? (
            <p className="text-sm font-mono text-ink-700 py-6">
              No expenses yet — add your first one above.
            </p>
          ) : (
            <div>
              {expenses.map((exp) => (
                <ExpenseItem
                  key={exp._id}
                  expense={exp}
                  onEdit={setEditing}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="font-serif text-lg font-semibold mb-4">By category</h3>
          <CategoryChart byCategory={summary?.byCategory} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
