const SummaryCards = ({ summary }) => {
  if (!summary) return null;

  const cards = [
    { label: "Total recorded", value: summary.total, accent: "text-ink-950" },
    { label: "This month", value: summary.thisMonth, accent: "text-copper-600" },
    { label: "Entries logged", value: summary.count, isCount: true, accent: "text-sage-500" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
      {cards.map((c) => (
        <div key={c.label} className="border border-ink-950/15 bg-white/60 p-5">
          <p className="text-xs font-mono uppercase tracking-widest text-ink-700 mb-2">
            {c.label}
          </p>
          <p className={`ledger-number text-3xl font-semibold ${c.accent}`}>
            {c.isCount ? c.value : `$${Number(c.value).toFixed(2)}`}
          </p>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
