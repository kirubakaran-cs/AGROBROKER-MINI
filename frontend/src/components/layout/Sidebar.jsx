import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';

export const Sidebar = () => {
  const location = useLocation();
  const { user, logoutUser } = useAuth();

  const navigationMatrix = [
    { label: 'Dashboard', path: '/' },
    { label: 'Farmers Registry', path: '/farmers' },
    { label: 'Commodity Inventory', path: '/products' },
    { label: 'Market Transactions', path: '/transactions' },
    { label: 'Financial Payments', path: '/payments' },
    { label: 'Security Profile', path: '/profile' }
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-full shrink-0 border-r border-slate-800 shadow-xl z-20">
      {/* Brand Terminal Heading Section */}
      <div className="h-16 flex items-center justify-center bg-slate-950 font-bold text-emerald-400 text-base tracking-widest border-b border-slate-800 shrink-0">
        AGROBROKER MINI
      </div>

      {/* Navigation Matrix Map Links Container */}
      <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto custom-scrollbar">
        {navigationMatrix.map((node) => {
          const isNodeActive = 
            location.pathname === node.path || 
            (node.path !== '/' && location.pathname.startsWith(node.path));

          return (
            <Link
              key={node.path}
              to={node.path}
              className={`flex items-center px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group ${
                isNodeActive 
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/30 font-semibold' 
                  : 'hover:bg-slate-800 hover:text-slate-100'
              }`}
            >
              {node.label}
            </Link>
          );
        })}
      </nav>

      {/* Account Termination/Context Metadata Card */}
      <div className="p-4 bg-slate-950 border-t border-slate-800 shrink-0 space-y-2">
        <div className="text-xs px-2 text-slate-400 truncate font-medium">
          Operator: <span className="text-slate-100 font-semibold">{user?.name || 'Systems Account'}</span>
        </div>
        <button
          onClick={logoutUser}
          className="w-full text-left px-4 py-2 text-xs font-bold text-rose-400 hover:bg-rose-950/40 hover:text-rose-300 rounded-lg transition-colors cursor-pointer"
        >
          Sign Out Session
        </button>
      </div>
    </aside>
  );
};