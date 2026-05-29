const severityStyles = {
  low: 'border-cyan-300/35 bg-cyan-300/10 text-cyan-100',
  medium: 'border-fuchsia-300/35 bg-fuchsia-300/10 text-fuchsia-100',
  high: 'border-rose-300/40 bg-rose-300/10 text-rose-100',
};

function RedFlagChip({ flag }) {
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 font-mono text-xs ${severityStyles[flag.severity] || severityStyles.low}`}
    >
      {flag.title}
    </span>
  );
}

export default RedFlagChip;
