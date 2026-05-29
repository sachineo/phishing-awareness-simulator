import { analyzeEmail } from '../utils/analyzeEmail';
import IOCExtractor from './IOCExtractor';
import RedFlagChip from './RedFlagChip';
import RiskMeter from './RiskMeter';

function EmailAnalyzer({ email }) {
  const analysis = analyzeEmail({
    sender: `${email.sender} <${email.senderEmail}>`,
    subject: email.subject,
    body: email.body,
  });

  return (
    <div className="mt-4 rounded-lg border border-cyan-300/20 bg-slate-950/70 p-4">
      <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
        <RiskMeter level={analysis.level} score={analysis.score} />
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-fuchsia-300">
            Final Verdict
          </p>
          <h4 className="mt-2 text-xl font-black text-white">{analysis.verdict}</h4>
          <div className="mt-4 flex flex-wrap gap-2">
            {analysis.flags.length ? (
              analysis.flags.map((flag) => <RedFlagChip flag={flag} key={flag.title} />)
            ) : (
              <span className="rounded-full border border-lime-300/40 bg-lime-300/10 px-3 py-1 font-mono text-xs text-lime-100">
                No strong red flags detected
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="rounded-md border border-white/10 bg-white/[0.04] p-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">Explanation</p>
          <div className="mt-3 space-y-3">
            {analysis.flags.map((flag) => (
              <div key={flag.title}>
                <p className="font-semibold text-white">{flag.title}</p>
                <p className="text-sm leading-6 text-slate-400">{flag.reason}</p>
              </div>
            ))}
          </div>
        </div>
        <IOCExtractor indicators={analysis.indicators} />
      </div>
    </div>
  );
}

export default EmailAnalyzer;
