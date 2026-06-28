import React from 'react';
import { useLocation } from 'react-router-dom';

export const Navbar = () => {
  const location = useLocation();

  const headerLabelMap = {
    '/': 'Dashboard Overview',
    '/farmers': 'Farmers Registry Management',
    '/farmers/add': 'Provision New Farmer Profile',
    '/products': 'Commodity Inventory Matrix',
    '/products/add': 'Catalog New Trade Asset',
    '/transactions': 'Market Order Execution Floor',
    '/payments': 'Financial Cash Book Settlement Ledger',
    '/profile': 'Security Management Profile'
  };

  // Extract matching clean title parsing dynamic parameters for sub-routes smoothly
  const resolveContextTitle = () => {
    const currentPath = location.pathname;
    if (headerLabelMap[currentPath]) return headerLabelMap[currentPath];
    if (currentPath.startsWith('/farmers/edit')) return 'Amend Farmer Registry Telemetry';
    if (currentPath.startsWith('/products/edit')) return 'Reconfigure Commodity Asset Metadata';
    return 'Agricultural Enterprise ERP Terminal';
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 md:px-8 shrink-0 z-10 shadow-xs">
      <h2 className="font-bold text-slate-800 text-base md:text-lg tracking-tight">
        {resolveContextTitle()}
      </h2>
      <div className="text-xs md:text-sm text-slate-500 font-semibold bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200">
        {new Date().toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}
      </div>
    </header>
  );
};