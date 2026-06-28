import React from 'react';

/**
 * Global application footer presenting operational telemetry data metrics
 */
export const Footer = () => {
  return (
    <footer className="h-10 bg-white border-t border-slate-200 flex items-center justify-between px-6 md:px-8 text-2xs font-semibold text-slate-400 shrink-0 select-none">
      <div>AGROBROKER-MINI Core ERP Engine v2.1.0</div>
      <div className="font-mono tracking-wider text-slate-400 uppercase">
        System Status: <span className="text-emerald-500 font-bold animate-pulse">Online</span>
      </div>
    </footer>
  );
};