import React from 'react';

/**
 * Higher-Order Grid Wrapper Component providing unified data-table scaffolding.
 * Encapsulates responsive layouts and clean blank states cleanly.
 */
export const Table = ({ headers, children, loading, isEmpty, emptyMessage = 'No matching operational telemetry rows captured.' }) => {
  return (
    <div className="w-full overflow-x-auto custom-scrollbar border border-slate-200 rounded-xl bg-white shadow-xs">
      <table className="w-full text-left border-collapse text-sm min-w-[600px]">
        <thead>
          <tr className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 uppercase tracking-wider text-2xs select-none">
            {headers.map((h, idx) => (
              <th key={idx} className={`p-4 ${h.className || ''}`}>{h.label}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 text-slate-700">
          {loading ? (
            <tr>
              <td colSpan={headers.length} className="p-12 text-center bg-white">
                <div className="w-8 h-8 spinner-ring mx-auto"></div>
              </td>
            </tr>
          ) : isEmpty ? (
            <tr>
              <td colSpan={headers.length} className="p-10 text-center text-slate-400 italic bg-white tracking-wide">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            children
          )}
        </tbody>
      </table>
    </div>
  );
};