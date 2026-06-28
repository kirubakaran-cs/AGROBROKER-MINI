import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="h-96 flex flex-col items-center justify-center text-center px-4 animate-fadeIn">
      <h2 className="text-5xl font-mono font-bold text-slate-300 tracking-tighter">404</h2>
      <h3 className="text-lg font-bold text-slate-800 mt-2">Routing Execution Address Mismatch</h3>
      <p className="text-sm text-slate-500 mt-1 max-w-sm">
        The system interface address target was not located within active platform tracking tables.
      </p>
      <Link
        to="/"
        className="mt-6 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs uppercase tracking-wider rounded-lg shadow-xs transition-colors cursor-pointer"
      >
        Return to Core Dashboard Terminal
      </Link>
    </div>
  );
}