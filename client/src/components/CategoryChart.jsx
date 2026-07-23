const COLORS = ["#b5652d", "#5f7a63", "#28496b", "#c98a52", "#132638", "#9c5223", "#0d1b2a", "#e7e3d8"];

const CategoryChart = ({ byCategory }) => {
  const entries = Object.entries(byCategory || {}).sort((a, b) => b[1] - a[1]);
  const max = Math.max(...entries.map(([, v]) => v), 1);

  if (entries.length === 0) {
    return (
      <p className="text-sm text-ink-700 font-mono">No spending recorded yet.</p>
    );
  }

  return (
    <div className="space-y-3">
      {entries.map(([category, value], i) => (
        <div key={category}>
          <div className="flex justify-between text-xs font-mono mb-1">
            <span>{category}</span>
            <span>${value.toFixed(2)}</span>
          </div>
          <div className="h-2 bg-ink-950/10 w-full">
            <div
              className="h-2"
              style={{
                width: `${(value / max) * 100}%`,
                backgroundColor: COLORS[i % COLORS.length],
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default CategoryChart;
