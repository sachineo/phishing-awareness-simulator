import { Download } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { caseStatuses } from '../data/detectorRules';
import { deleteCase, exportCases, getCases, updateCase } from '../utils/caseStorage';
import CaseDetailPanel from './CaseDetailPanel';
import CaseTable from './CaseTable';

const downloadFile = ({ filename, mimeType, content }) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};

function CaseTracker({ refreshKey }) {
  const [cases, setCases] = useState([]);
  const [selectedCase, setSelectedCase] = useState(null);
  const [filters, setFilters] = useState({
    status: 'All',
    level: 'All',
    query: '',
  });

  useEffect(() => {
    const loadedCases = getCases();
    setCases(loadedCases);
    setSelectedCase((current) =>
      current ? loadedCases.find((item) => item.id === current.id) || null : loadedCases[0] || null,
    );
  }, [refreshKey]);

  const filteredCases = useMemo(() => {
    const query = filters.query.trim().toLowerCase();

    return cases.filter((item) => {
      const matchesStatus = filters.status === 'All' || item.status === filters.status;
      const matchesLevel = filters.level === 'All' || item.level === filters.level;
      const searchable = [
        item.sender,
        item.subject,
        item.status,
        item.level,
        ...(item.indicators?.domains || []),
        ...(item.indicators?.urls || []),
      ]
        .join(' ')
        .toLowerCase();

      return matchesStatus && matchesLevel && (!query || searchable.includes(query));
    });
  }, [cases, filters]);

  const handleUpdate = (id, updates) => {
    const updated = updateCase(id, updates);
    const nextCases = getCases();
    setCases(nextCases);
    setSelectedCase(updated);
  };

  const handleDelete = (id) => {
    const nextCases = deleteCase(id);
    setCases(nextCases);
    setSelectedCase(nextCases[0] || null);
  };

  const handleExport = (format) => {
    downloadFile(exportCases(format, filteredCases));
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-300">
            IOC Case Tracker
          </p>
          <h2 className="mt-3 text-3xl font-black text-white">Local Investigation Queue</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
            Track reported phishing indicators, risk scores, analyst notes, and case status in
            browser localStorage. This is not victim tracking.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            className="inline-flex items-center gap-2 rounded-md border border-cyan-300/45 bg-cyan-300/10 px-4 py-3 text-sm font-bold text-cyan-100 hover:bg-cyan-300 hover:text-slate-950 disabled:opacity-45"
            disabled={!filteredCases.length}
            onClick={() => handleExport('json')}
            type="button"
          >
            <Download className="h-4 w-4" />
            Export JSON
          </button>
          <button
            className="inline-flex items-center gap-2 rounded-md border border-lime-300/45 bg-lime-300/10 px-4 py-3 text-sm font-bold text-lime-100 hover:bg-lime-300 hover:text-slate-950 disabled:opacity-45"
            disabled={!filteredCases.length}
            onClick={() => handleExport('csv')}
            type="button"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
        </div>
      </div>

      <div className="grid gap-3 rounded-lg border border-white/10 bg-white/[0.05] p-4 md:grid-cols-3">
        <div>
          <label className="text-sm font-semibold text-slate-200" htmlFor="statusFilter">
            Status
          </label>
          <select
            className="mt-2 w-full rounded-md border border-cyan-300/20 bg-slate-950/75 px-4 py-3 text-sm text-cyan-50"
            id="statusFilter"
            value={filters.status}
            onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value }))}
          >
            <option>All</option>
            {caseStatuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-semibold text-slate-200" htmlFor="levelFilter">
            Risk Level
          </label>
          <select
            className="mt-2 w-full rounded-md border border-cyan-300/20 bg-slate-950/75 px-4 py-3 text-sm text-cyan-50"
            id="levelFilter"
            value={filters.level}
            onChange={(event) => setFilters((current) => ({ ...current, level: event.target.value }))}
          >
            {['All', 'Low', 'Medium', 'High', 'Critical'].map((level) => (
              <option key={level}>{level}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-semibold text-slate-200" htmlFor="caseSearch">
            Domain / Keyword Search
          </label>
          <input
            className="mt-2 w-full rounded-md border border-cyan-300/20 bg-slate-950/75 px-4 py-3 text-sm text-cyan-50"
            id="caseSearch"
            placeholder="support-security-login.com"
            value={filters.query}
            onChange={(event) => setFilters((current) => ({ ...current, query: event.target.value }))}
          />
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <CaseTable cases={filteredCases} selectedId={selectedCase?.id} onSelect={setSelectedCase} />
        <CaseDetailPanel
          selectedCase={selectedCase}
          onDelete={handleDelete}
          onUpdate={handleUpdate}
        />
      </div>
    </section>
  );
}

export default CaseTracker;
