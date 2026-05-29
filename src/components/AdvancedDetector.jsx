import { Save, ScanLine } from 'lucide-react';
import { useMemo, useState } from 'react';
import { analyzeEmail } from '../utils/analyzeEmail';
import { saveCase } from '../utils/caseStorage';
import IOCExtractor from './IOCExtractor';
import RedFlagChip from './RedFlagChip';
import RiskMeter from './RiskMeter';

const sample = {
  sender: 'alerts@support-security-login.com',
  subject: 'Urgent: Verify now to avoid account suspension',
  body: `Reply-To: help@account-verify-secure.net

Dear user,
Your account will be suspended today. Verify now at [official portal](https://support-security-login.com/verify).
Provide your password and OTP to restore access immediately!!!!`,
};

function AdvancedDetector({ onCaseSaved }) {
  const [form, setForm] = useState(sample);
  const [analysis, setAnalysis] = useState(null);
  const [message, setMessage] = useState('');

  const canSave = useMemo(() => Boolean(analysis), [analysis]);

  const handleChange = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleAnalyze = () => {
    const result = analyzeEmail(form);
    setAnalysis(result);
    setMessage('Local analysis complete. No data was sent anywhere.');
  };

  const handleSaveCase = () => {
    if (!analysis) {
      return;
    }

    const newCase = saveCase({
      sender: form.sender,
      subject: form.subject,
      bodyPreview: form.body.slice(0, 220),
      score: analysis.score,
      level: analysis.level,
      verdict: analysis.verdict,
      flags: analysis.flags,
      indicators: analysis.indicators,
    });

    setMessage(`Case ${newCase.id.slice(0, 8)} saved to local IOC tracker.`);
    onCaseSaved?.(newCase);
  };

  return (
    <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <div className="rounded-lg border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-300">
          Local Advanced Detector
        </p>
        <h2 className="mt-3 text-3xl font-black text-white">Analyze a Sample Email</h2>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          Paste a suspicious training sample. The detector runs in your browser using local rules for
          sender risk, URLs, fake headers, suspicious keywords, attachments, and link mismatch patterns.
        </p>

        <div className="mt-5 space-y-4">
          <div>
            <label className="text-sm font-semibold text-slate-200" htmlFor="sender">
              Sender Email
            </label>
            <input
              className="mt-2 w-full rounded-md border border-cyan-300/20 bg-slate-950/75 px-4 py-3 font-mono text-sm text-cyan-50 outline-none transition focus:border-cyan-300 focus:shadow-neon"
              id="sender"
              value={form.sender}
              onChange={(event) => handleChange('sender', event.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-200" htmlFor="subject">
              Subject
            </label>
            <input
              className="mt-2 w-full rounded-md border border-cyan-300/20 bg-slate-950/75 px-4 py-3 text-sm text-cyan-50 outline-none transition focus:border-cyan-300 focus:shadow-neon"
              id="subject"
              value={form.subject}
              onChange={(event) => handleChange('subject', event.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-200" htmlFor="body">
              Email Body / Headers
            </label>
            <textarea
              className="mt-2 min-h-[260px] w-full resize-y rounded-md border border-cyan-300/20 bg-slate-950/75 px-4 py-3 font-mono text-sm leading-6 text-cyan-50 outline-none transition focus:border-cyan-300 focus:shadow-neon"
              id="body"
              value={form.body}
              onChange={(event) => handleChange('body', event.target.value)}
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            className="inline-flex items-center gap-2 rounded-md border border-cyan-300/60 bg-cyan-300 px-5 py-3 font-bold text-slate-950 shadow-neon transition hover:-translate-y-0.5 hover:bg-cyan-200"
            onClick={handleAnalyze}
            type="button"
          >
            <ScanLine className="h-4 w-4" />
            Run Local Scan
          </button>
          <button
            className="inline-flex items-center gap-2 rounded-md border border-lime-300/45 bg-lime-300/10 px-5 py-3 font-bold text-lime-100 transition hover:-translate-y-0.5 hover:bg-lime-300 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0"
            disabled={!canSave}
            onClick={handleSaveCase}
            type="button"
          >
            <Save className="h-4 w-4" />
            Save to Case Tracker
          </button>
        </div>

        {message && (
          <div className="mt-5 rounded-md border border-lime-300/30 bg-lime-300/10 px-4 py-3 font-mono text-sm text-lime-100">
            {message}
          </div>
        )}
      </div>

      <div className="rounded-lg border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl">
        {analysis ? (
          <div className="space-y-4">
            <RiskMeter level={analysis.level} score={analysis.score} />
            <div className="rounded-lg border border-white/10 bg-slate-950/70 p-4">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-fuchsia-300">
                Scan Status
              </p>
              <h3 className="mt-2 text-2xl font-black text-white">{analysis.verdict}</h3>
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
            <IOCExtractor indicators={analysis.indicators} />
            <div className="rounded-lg border border-cyan-300/20 bg-slate-950/80 p-4 font-mono text-sm text-slate-300">
              <p className="text-cyan-300">Recommended Action</p>
              <ul className="mt-3 space-y-2">
                {analysis.advice.map((item) => (
                  <li key={item}>// {item}</li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="flex min-h-[520px] items-center justify-center rounded-lg border border-dashed border-cyan-300/25 bg-slate-950/55 p-6 text-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-300">
                Awaiting Scan
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                Run the local detector to generate a risk score, indicators, red flags, and case
                tracker evidence.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default AdvancedDetector;
