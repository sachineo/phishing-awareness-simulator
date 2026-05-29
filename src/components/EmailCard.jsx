import { Search } from 'lucide-react';
import { useState } from 'react';
import EmailAnalyzer from './EmailAnalyzer';

const riskStyles = {
  Low: 'border-lime-300/40 bg-lime-300/10 text-lime-100',
  Medium: 'border-cyan-300/40 bg-cyan-300/10 text-cyan-100',
  High: 'border-fuchsia-300/40 bg-fuchsia-300/10 text-fuchsia-100',
  Critical: 'border-rose-300/40 bg-rose-300/10 text-rose-100',
};

function EmailCard({ email }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="rounded-lg border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl transition hover:border-cyan-300/35 hover:shadow-neon">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
            {email.category}
          </p>
          <h3 className="mt-2 text-xl font-bold text-white">{email.subject}</h3>
          <p className="mt-2 font-mono text-xs text-slate-500">
            {email.sender} &lt;{email.senderEmail}&gt;
          </p>
        </div>
        <span className={`rounded-full border px-3 py-1 font-mono text-xs ${riskStyles[email.risk]}`}>
          {email.risk}
        </span>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-300">{email.body}</p>
      <button
        className="mt-5 inline-flex items-center gap-2 rounded-md border border-cyan-300/50 bg-cyan-300/10 px-4 py-2 text-sm font-bold text-cyan-100 transition hover:-translate-y-0.5 hover:bg-cyan-300 hover:text-slate-950"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        <Search className="h-4 w-4" />
        {open ? 'Hide Analysis' : 'Analyze Email'}
      </button>
      {open && <EmailAnalyzer email={email} />}
    </article>
  );
}

export default EmailCard;
