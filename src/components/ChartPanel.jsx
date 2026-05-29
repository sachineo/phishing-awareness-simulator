function ChartPanel({ title, children }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">{title}</p>
      <div className="h-72">{children}</div>
    </div>
  );
}

export default ChartPanel;
