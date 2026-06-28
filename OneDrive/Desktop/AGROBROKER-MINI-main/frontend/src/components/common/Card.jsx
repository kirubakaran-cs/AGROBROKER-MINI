import React from 'react';

/**
 * Reusable layout box canvas wrapped in systemic padding and borders
 */
export const Card = ({ children, title, className = '', headerActions }) => {
  return (
    <div className={`bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden ${className}`}>
      {title && (
        <div className="px-6 py-4 bg-slate-50/60 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">{title}</h3>
          {headerActions && <div className="flex items-center gap-2">{headerActions}</div>}
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  );
};