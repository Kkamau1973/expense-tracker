const CATEGORY_DOT = {
  Food: "bg-copper-500",
  Transport: "bg-ink-700",
  Housing: "bg-sage-500",
  Utilities: "bg-copper-400",
  Entertainment: "bg-ink-950",
  Health: "bg-copper-600",
  Shopping: "bg-ink-800",
  Other: "bg-ink-700",
};

const ExpenseItem = ({ expense, onEdit, onDelete }) => {
  return (
    <div className="flex items-center justify-between border-b border-ink-950/10 py-4">
      <div className="flex items-start gap-3">
        <span
          className={`mt-1.5 w-2 h-2 rounded-full ${CATEGORY_DOT[expense.category] || "bg-ink-700"}`}
        />
        <div>
          <p className="font-medium">{expense.description}</p>
          <p className="text-xs font-mono text-ink-700">
            {expense.category} · {new Date(expense.date).toLocaleDateString()}
          </p>
          {expense.notes && (
            <p className="text-xs text-ink-700/80 mt-1 italic">{expense.notes}</p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <span className="ledger-number text-lg font-semibold">
          ${expense.amount.toFixed(2)}
        </span>
        <div className="flex gap-2 text-xs font-mono">
          <button onClick={() => onEdit(expense)} className="underline hover:text-copper-600">
            edit
          </button>
          <button
            onClick={() => onDelete(expense._id)}
            className="underline hover:text-red-700"
          >
            delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExpenseItem;
