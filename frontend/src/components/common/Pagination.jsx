import React from 'react';

/**
 * Standard reusable layout widget to sequence large database telemetry listings
 */
export const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  return (
    <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-200 flex items-center justify-between shrink-0 select-none">
      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="px-4 py-2 text-xs font-bold bg-white border border-slate-300 rounded-md text-slate-600 hover:bg-slate-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-xs"
      >
        Previous Set
      </button>
      
      <div className="text-xs font-bold text-slate-500 tracking-wide uppercase">
        Set {currentPage} of {totalPages} Blocks
      </div>
      
      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="px-4 py-2 text-xs font-bold bg-white border border-slate-300 rounded-md text-slate-600 hover:bg-slate-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-xs"
      >
        Next Set
      </button>
    </div>
  );
};