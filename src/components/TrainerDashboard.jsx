import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  categoryBreakdown,
  completionStatus,
  dashboardStats,
  difficultQuestions,
  missedRedFlags,
  recentActivity,
  scoreTrend,
} from '../data/dashboardData';
import ChartPanel from './ChartPanel';
import DashboardCard from './DashboardCard';

const chartColors = ['#22d3ee', '#d946ef', '#a3e635', '#60a5fa', '#fb7185'];

function TrainerDashboard() {
  return (
    <section className="space-y-5">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-300">
          Trainer Dashboard
        </p>
        <h2 className="mt-3 text-3xl font-black text-white">Mock Awareness Analytics</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
          Portfolio dashboard using mock training data only. No real authentication or campaign
          monitoring is included.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {dashboardStats.map((stat) => (
          <DashboardCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <ChartPanel title="Quiz Score Trend">
          <ResponsiveContainer height="100%" width="100%">
            <LineChart data={scoreTrend}>
              <CartesianGrid stroke="rgba(148,163,184,0.16)" />
              <XAxis dataKey="week" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ background: '#020617', border: '1px solid rgba(34,211,238,0.35)' }} />
              <Line dataKey="score" stroke="#22d3ee" strokeWidth={3} type="monotone" />
            </LineChart>
          </ResponsiveContainer>
        </ChartPanel>
        <ChartPanel title="Risk Category Breakdown">
          <ResponsiveContainer height="100%" width="100%">
            <BarChart data={categoryBreakdown}>
              <CartesianGrid stroke="rgba(148,163,184,0.16)" />
              <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 10 }} />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ background: '#020617', border: '1px solid rgba(217,70,239,0.35)' }} />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {categoryBreakdown.map((entry, index) => (
                  <Cell fill={chartColors[index % chartColors.length]} key={entry.name} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartPanel>
        <ChartPanel title="Completion Status">
          <ResponsiveContainer height="100%" width="100%">
            <PieChart>
              <Pie data={completionStatus} dataKey="value" innerRadius={62} outerRadius={96} paddingAngle={4}>
                {completionStatus.map((entry, index) => (
                  <Cell fill={chartColors[index % chartColors.length]} key={entry.name} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#020617', border: '1px solid rgba(163,230,53,0.35)' }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartPanel>
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <div className="rounded-lg border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl xl:col-span-1">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
            Recent Trainee Activity
          </p>
          <div className="mt-4 space-y-3">
            {recentActivity.map((item) => (
              <div className="rounded-md border border-white/10 bg-slate-950/60 p-3" key={`${item.trainee}-${item.time}`}>
                <p className="font-semibold text-white">{item.trainee}</p>
                <p className="mt-1 text-sm text-slate-400">{item.action} / {item.score}</p>
                <p className="mt-1 font-mono text-xs text-slate-600">{item.time}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-fuchsia-300">
            Top Missed Red Flags
          </p>
          <div className="mt-4 space-y-3">
            {missedRedFlags.map((item) => (
              <div className="flex items-center justify-between rounded-md border border-white/10 bg-slate-950/60 p-3" key={item.flag}>
                <span className="text-sm text-slate-300">{item.flag}</span>
                <span className="font-mono text-cyan-300">{item.misses}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-lime-300">
            Difficult Quiz Questions
          </p>
          <div className="mt-4 space-y-3">
            {difficultQuestions.map((item) => (
              <div className="flex items-center justify-between rounded-md border border-white/10 bg-slate-950/60 p-3" key={item.question}>
                <span className="text-sm text-slate-300">{item.question}</span>
                <span className="font-mono text-rose-300">{item.incorrect}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TrainerDashboard;
