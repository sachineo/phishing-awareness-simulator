function FeatureCard({ icon: Icon, title, text, label }) {
  return (
    <div className="group rounded-lg border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl transition duration-200 hover:-translate-y-1 hover:border-cyan-300/45 hover:shadow-neon">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="rounded-md border border-cyan-300/30 bg-cyan-300/10 p-3 text-cyan-200">
          <Icon className="h-5 w-5" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-fuchsia-300">
          {label}
        </span>
      </div>
      <h3 className="text-lg font-bold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
    </div>
  );
}

export default FeatureCard;
