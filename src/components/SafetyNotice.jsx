import { ShieldCheck } from 'lucide-react';

function SafetyNotice({ compact = false }) {
  return (
    <div className="rounded-lg border border-lime-300/30 bg-lime-300/10 p-4 text-lime-50 shadow-lime backdrop-blur">
      <div className="flex items-start gap-3">
        <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-lime-300" />
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-lime-300">Defensive Use Only</p>
          <p className={`mt-2 text-sm leading-6 text-lime-50/90 ${compact ? '' : 'max-w-4xl'}`}>
            This platform is for cybersecurity awareness and defensive training only. It uses mock data,
            local analysis, and local case tracking. It does not send emails, collect credentials,
            impersonate brands, track victims, or deliver payloads.
          </p>
        </div>
      </div>
    </div>
  );
}

export default SafetyNotice;
