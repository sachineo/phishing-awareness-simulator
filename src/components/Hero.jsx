import { Activity, Radar, ShieldAlert, Terminal } from 'lucide-react';
import FeatureCard from './FeatureCard';
import SafetyNotice from './SafetyNotice';

const features = [
  {
    icon: ShieldAlert,
    title: 'Fake Email Examples',
    text: 'Practice with realistic but safe mock emails.',
    label: 'TRAIN',
  },
  {
    icon: Radar,
    title: 'Red Flags Detector',
    text: 'Detect red flags using local rule-based analysis.',
    label: 'SCAN',
  },
  {
    icon: Terminal,
    title: 'Interactive Quiz',
    text: 'Test awareness with interactive phishing quizzes.',
    label: 'QUIZ',
  },
  {
    icon: Activity,
    title: 'Trainer Dashboard',
    text: 'Track training performance using a mock trainer dashboard.',
    label: 'MOCK',
  },
];

function Hero({ onNavigate }) {
  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.38em] text-lime-300">
            Training Mode / Defensive Lab
          </p>
          <h1 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-7xl">
            Phishing Awareness <span className="text-cyan-300">Simulator</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Train teams to identify suspicious emails, spot red flags, and build safer digital
            habits through interactive cyber awareness labs.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              className="rounded-md border border-cyan-300/60 bg-cyan-300 px-5 py-3 font-bold text-slate-950 shadow-neon transition hover:-translate-y-0.5 hover:bg-cyan-200"
              onClick={() => onNavigate('examples')}
              type="button"
            >
              Launch Training
            </button>
            <button
              className="rounded-md border border-fuchsia-300/50 bg-fuchsia-400/10 px-5 py-3 font-bold text-fuchsia-100 transition hover:-translate-y-0.5 hover:bg-fuchsia-400/20 hover:shadow-violet"
              onClick={() => onNavigate('detector')}
              type="button"
            >
              Analyze Sample Email
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-lg border border-cyan-300/25 bg-slate-950/75 p-5 shadow-neon">
          <div className="scanner-line absolute left-0 right-0 top-0 h-20 bg-gradient-to-b from-cyan-300/0 via-cyan-300/20 to-cyan-300/0" />
          <div className="relative space-y-4">
            <div className="flex items-center justify-between border-b border-cyan-300/20 pb-3">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-300">
                Fake Email Threat Scanner
              </p>
              <span className="rounded-full border border-rose-300/40 bg-rose-300/10 px-3 py-1 font-mono text-xs text-rose-200">
                SIMULATED
              </span>
            </div>
            <div className="rounded-md border border-white/10 bg-white/[0.04] p-4 font-mono text-sm text-slate-300">
              <p className="text-slate-500">From: alerts@support-security-login.com</p>
              <p className="mt-2 text-cyan-100">Subject: Urgent verification required</p>
              <p className="mt-4 text-slate-400">
                Scan status: <span className="text-lime-300">Indicators extracted</span>
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {['THREAT LEVEL', 'SCAN STATUS', 'HUMAN RISK'].map((item, index) => (
                <div className="rounded-md border border-white/10 bg-white/[0.05] p-3" key={item}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                    {item}
                  </p>
                  <p className="mt-2 font-mono text-sm text-cyan-200">
                    {index === 0 ? 'HIGH' : index === 1 ? 'LOCAL' : 'TRAIN'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SafetyNotice />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </section>
    </div>
  );
}

export default Hero;
