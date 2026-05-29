const toneStyles = {
  cyan: 'border-cyan-300/30 text-cyan-300',
  lime: 'border-lime-300/30 text-lime-300',
  violet: 'border-fuchsia-300/30 text-fuchsia-300',
  rose: 'border-rose-300/30 text-rose-300',
  blue: 'border-blue-300/30 text-blue-300',
};

function DashboardCard({ label, value, tone = 'cyan' }) {
  return (
    <div className={`rounded-lg border bg-white/[0.06] p-5 backdrop-blur-xl ${toneStyles[tone]}`}>
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-slate-500">{label}</p>
      <p className="mt-3 font-mono text-3xl font-black text-white">{value}</p>
    </div>
  );
}

export default DashboardCard;
