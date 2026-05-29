import { BarChart3, BookOpen, Home, Menu, Radar, Shield, X, ClipboardList } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'examples', label: 'Training Examples', icon: BookOpen },
  { id: 'detector', label: 'Advanced Detector', icon: Radar },
  { id: 'cases', label: 'IOC Case Tracker', icon: ClipboardList },
  { id: 'quiz', label: 'Quiz', icon: Shield },
  { id: 'dashboard', label: 'Trainer Dashboard', icon: BarChart3 },
  { id: 'safety', label: 'About Safety', icon: Shield },
];

function Navbar({ activeSection, onNavigate }) {
  const [open, setOpen] = useState(false);

  const handleNavigate = (id) => {
    onNavigate(id);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-cyan-300/15 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <button
          className="flex items-center gap-3 text-left"
          onClick={() => handleNavigate('home')}
          type="button"
        >
          <div className="rounded-md border border-cyan-300/40 bg-cyan-300/10 p-2 text-cyan-200 shadow-neon">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-300">
              PAS Lab
            </p>
            <p className="text-sm font-bold text-white">Phishing Awareness Simulator</p>
          </div>
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;

            return (
              <button
                className={`rounded-md px-3 py-2 text-sm font-semibold transition hover:bg-white/10 ${
                  active ? 'bg-cyan-300/15 text-cyan-200' : 'text-slate-300'
                }`}
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                type="button"
              >
                <span className="inline-flex items-center gap-2">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        <button
          className="rounded-md border border-white/10 bg-white/10 p-2 text-slate-100 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-cyan-300/15 bg-slate-950/95 px-4 py-3 lg:hidden">
          <div className="grid gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  className="flex items-center gap-3 rounded-md px-3 py-3 text-left text-sm font-semibold text-slate-200 hover:bg-cyan-300/10"
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  type="button"
                >
                  <Icon className="h-4 w-4 text-cyan-300" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
