import { riskLevelConfig } from '../data/detectorRules';

function RiskMeter({ score = 0, level = 'Low' }) {
  const config = riskLevelConfig[level] || riskLevelConfig.Low;

  return (
    <div className={`rounded-lg border ${config.border} bg-slate-950/70 p-4`}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-slate-500">Threat Level</p>
          <p className={`mt-1 text-2xl font-black ${config.color}`}>{level}</p>
        </div>
        <p className="font-mono text-4xl font-black text-white">{score}</p>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-white/10">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${config.bar} transition-all duration-500`}
          style={{ width: `${Math.min(100, Math.max(0, score))}%` }}
        />
      </div>
      <div className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
        <span>Low</span>
        <span>Medium</span>
        <span>High</span>
        <span>Critical</span>
      </div>
    </div>
  );
}

export default RiskMeter;
