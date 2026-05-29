import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Database, Lock, MailX, RadioTower, ShieldOff } from 'lucide-react';
import AdvancedDetector from './components/AdvancedDetector';
import CaseTracker from './components/CaseTracker';
import EmailCard from './components/EmailCard';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import QuizCard from './components/QuizCard';
import SafetyNotice from './components/SafetyNotice';
import TrainerDashboard from './components/TrainerDashboard';
import { mockThreatIntel } from './data/mockThreatIntel';
import { phishingExamples } from './data/phishingExamples';

const safetyChecklist = [
  'No real email sending',
  'No credential collection',
  'No tracking links',
  'No malicious payloads',
  'No impersonation campaigns',
  'Educational mock data only',
];

function SectionShell({ eyebrow, title, children }) {
  return (
    <section className="space-y-5">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-300">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-black text-white">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function TrainingExamples() {
  return (
    <SectionShell eyebrow="Training Email Examples" title="Safe Mock Phishing Library">
      <SafetyNotice compact />
      <div className="grid gap-5 xl:grid-cols-2">
        {phishingExamples.map((email) => (
          <EmailCard email={email} key={email.id} />
        ))}
      </div>
    </SectionShell>
  );
}

function ThreatIntelPanel() {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl">
      <p className="font-mono text-xs uppercase tracking-[0.24em] text-fuchsia-300">
        Mock Threat Intel Feed
      </p>
      <div className="mt-4 grid gap-3">
        {mockThreatIntel.map((item) => (
          <div className="rounded-md border border-white/10 bg-slate-950/70 p-4" key={item.indicator}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-sm text-cyan-200">{item.indicator}</p>
              <span className="rounded-full border border-lime-300/30 bg-lime-300/10 px-3 py-1 font-mono text-xs text-lime-100">
                {item.confidence}
              </span>
            </div>
            <p className="mt-2 text-xs uppercase tracking-[0.18em] text-slate-600">{item.type}</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">{item.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SafetyPage() {
  return (
    <SectionShell eyebrow="Responsible Use" title="Built for Awareness, Not Attack">
      <div className="grid gap-5 lg:grid-cols-[1fr_0.75fr]">
        <div className="rounded-lg border border-lime-300/25 bg-lime-300/10 p-6 shadow-lime backdrop-blur-xl">
          <p className="text-lg leading-8 text-lime-50/90">
            This simulator is designed only for defensive cybersecurity education. It uses mock email
            samples and local analysis to teach users how to recognize phishing indicators. It does
            not send phishing emails, collect passwords, impersonate brands, or track victims.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {safetyChecklist.map((item) => (
              <div className="flex items-center gap-3 rounded-md border border-white/10 bg-slate-950/45 p-3" key={item}>
                <CheckCircle2 className="h-5 w-5 text-lime-300" />
                <span className="text-sm font-semibold text-slate-100">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-rose-300/20 bg-rose-300/10 p-6 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <ShieldOff className="h-6 w-6 text-rose-300" />
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-rose-300">
              Not Included
            </p>
          </div>
          <ul className="mt-5 space-y-3 text-sm leading-6 text-rose-50/85">
            <li>No SMTP integration or delivery automation.</li>
            <li>No fake login pages or credential harvesting.</li>
            <li>No tracking pixels or victim surveillance.</li>
            <li>No payloads, malware attachments, or bypass instructions.</li>
          </ul>
        </div>
      </div>
    </SectionShell>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [caseRefreshKey, setCaseRefreshKey] = useState(0);

  const navigate = (section) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sections = {
    home: <Hero onNavigate={navigate} />,
    examples: <TrainingExamples />,
    detector: (
      <div className="space-y-5">
        <AdvancedDetector onCaseSaved={() => setCaseRefreshKey((value) => value + 1)} />
        <ThreatIntelPanel />
      </div>
    ),
    cases: <CaseTracker refreshKey={caseRefreshKey} />,
    quiz: (
      <SectionShell eyebrow="Interactive Quiz" title="Is This Phishing or Safe?">
        <QuizCard />
      </SectionShell>
    ),
    dashboard: <TrainerDashboard />,
    safety: <SafetyPage />,
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#050711] text-slate-100">
      <div className="pointer-events-none fixed inset-0 bg-grid bg-[length:36px_36px] opacity-35" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.22),transparent_32%),radial-gradient(circle_at_82%_16%,rgba(217,70,239,0.2),transparent_30%),linear-gradient(135deg,rgba(163,230,53,0.08),transparent_45%)]" />
      <Navbar activeSection={activeSection} onNavigate={navigate} />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 grid gap-3 md:grid-cols-4">
          {[
            { icon: Lock, label: 'Local Only', value: 'No backend' },
            { icon: MailX, label: 'No Sending', value: 'Training data' },
            { icon: Database, label: 'Case Store', value: 'localStorage' },
            { icon: RadioTower, label: 'Threat Feed', value: 'Mock intel' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div className="rounded-lg border border-white/10 bg-white/[0.05] p-4 backdrop-blur" key={item.label}>
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 text-cyan-300" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm font-bold text-white">{item.value}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {sections[activeSection]}

        <footer className="mt-10 border-t border-cyan-300/15 py-6 text-center font-mono text-sm text-slate-500">
          <span className="inline-flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-lime-300" />
            Defensive cybersecurity education only / Developed by Sachin Thilak
          </span>
        </footer>
      </div>
    </main>
  );
}

export default App;
