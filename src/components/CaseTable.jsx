function CaseTable({ cases, selectedId, onSelect }) {
  return (
    <div className="overflow-hidden rounded-lg border border-cyan-300/15 bg-slate-950/65">
      <div className="overflow-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead className="bg-slate-950/95 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
            <tr>
              <th className="px-4 py-4">Case</th>
              <th className="px-4 py-4">Status</th>
              <th className="px-4 py-4">Level</th>
              <th className="px-4 py-4">Sender</th>
              <th className="px-4 py-4">Subject</th>
              <th className="px-4 py-4">Created</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {cases.length ? (
              cases.map((item) => (
                <tr
                  className={`cursor-pointer border-t border-white/5 transition hover:bg-cyan-300/10 ${
                    selectedId === item.id ? 'bg-cyan-300/10' : ''
                  }`}
                  key={item.id}
                  onClick={() => onSelect(item)}
                >
                  <td className="px-4 py-3 font-mono text-slate-400">{item.id.slice(0, 8)}</td>
                  <td className="px-4 py-3 text-slate-200">{item.status}</td>
                  <td className="px-4 py-3 font-semibold text-fuchsia-200">{item.level}</td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-400">{item.sender}</td>
                  <td className="px-4 py-3 text-slate-300">{item.subject}</td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-500">
                    {new Date(item.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="px-4 py-12 text-center text-slate-500" colSpan="6">
                  No cases match the current filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CaseTable;
