function IOCExtractor({ indicators }) {
  const groups = [
    { label: 'Senders', values: indicators.senders },
    { label: 'Domains', values: indicators.domains },
    { label: 'URLs', values: indicators.urls },
    { label: 'Keywords', values: indicators.keywords },
    { label: 'Patterns', values: indicators.suspiciousPatterns },
  ];

  return (
    <div className="rounded-md border border-white/10 bg-white/[0.04] p-4">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-lime-300">IOC Summary</p>
      <div className="mt-3 space-y-3">
        {groups.map((group) => (
          <div key={group.label}>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
              {group.label}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {group.values?.length ? (
                group.values.map((value) => (
                  <span
                    className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 font-mono text-xs text-slate-300"
                    key={value}
                  >
                    {value}
                  </span>
                ))
              ) : (
                <span className="font-mono text-xs text-slate-600">None detected</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default IOCExtractor;
