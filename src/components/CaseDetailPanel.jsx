import { Trash2 } from 'lucide-react';
import { caseStatuses } from '../data/detectorRules';

function CaseDetailPanel({ selectedCase, onUpdate, onDelete }) {
  if (!selectedCase) {
    return (
      <div className="rounded-lg border border-white/10 bg-white/[0.05] p-5 text-slate-500">
        Select a case to review indicators, update status, and add analyst notes.
      </div>
    );
  }

  return (
    <aside className="rounded-lg border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-lime-300">
            Case Detail
          </p>
          <h3 className="mt-2 text-xl font-black text-white">{selectedCase.subject}</h3>
        </div>
        <button
          className="rounded-md border border-rose-300/35 bg-rose-300/10 p-2 text-rose-100 hover:bg-rose-300 hover:text-slate-950"
          onClick={() => onDelete(selectedCase.id)}
          type="button"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 grid gap-3 font-mono text-xs text-slate-400">
        <p>Sender: {selectedCase.sender}</p>
        <p>Risk: {selectedCase.level} / {selectedCase.score}</p>
        <p>Verdict: {selectedCase.verdict}</p>
      </div>

      <label className="mt-5 block text-sm font-semibold text-slate-200" htmlFor="caseStatus">
        Status
      </label>
      <select
        className="mt-2 w-full rounded-md border border-cyan-300/20 bg-slate-950/75 px-4 py-3 text-sm text-cyan-50 outline-none focus:border-cyan-300"
        id="caseStatus"
        value={selectedCase.status}
        onChange={(event) => onUpdate(selectedCase.id, { status: event.target.value })}
      >
        {caseStatuses.map((status) => (
          <option key={status}>{status}</option>
        ))}
      </select>

      <label className="mt-5 block text-sm font-semibold text-slate-200" htmlFor="caseNotes">
        Analyst Notes
      </label>
      <textarea
        className="mt-2 min-h-[130px] w-full rounded-md border border-cyan-300/20 bg-slate-950/75 px-4 py-3 text-sm leading-6 text-cyan-50 outline-none focus:border-cyan-300"
        id="caseNotes"
        value={selectedCase.notes || ''}
        onChange={(event) => onUpdate(selectedCase.id, { notes: event.target.value })}
      />

      <div className="mt-5 space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">Indicators</p>
        {['domains', 'urls', 'suspiciousPatterns'].map((key) => (
          <div key={key}>
            <p className="text-xs font-semibold uppercase text-slate-500">{key}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {selectedCase.indicators?.[key]?.length ? (
                selectedCase.indicators[key].map((value) => (
                  <span
                    className="rounded-full border border-white/10 bg-slate-950/80 px-3 py-1 font-mono text-xs text-slate-300"
                    key={value}
                  >
                    {value}
                  </span>
                ))
              ) : (
                <span className="text-xs text-slate-600">None</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}

export default CaseDetailPanel;
