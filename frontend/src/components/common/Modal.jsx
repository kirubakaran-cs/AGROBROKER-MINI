import React from 'react';

/**
 * Reusable modal dialog overlay providing an isolated view for focused actions
 */
export const Modal = ({ isOpen, onClose, title, children, footerActions }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden transform transition-all">
        {/* Header Block */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">{title || 'System Notification'}</h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors text-lg font-bold p-1 cursor-pointer select-none focus:outline-none"
          >
            &times;
          </button>
        </div>

        {/* Content Body Canvas */}
        <div className="p-6 overflow-y-auto max-h-[70vh] custom-scrollbar text-sm text-slate-600 leading-relaxed">
          {children}
        </div>

        {/* Footer Controlled Actions Panel */}
        {footerActions && (
          <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-3 shrink-0">
            {footerActions}
          </div>
        )}
      </div>
    </div>
  );
};