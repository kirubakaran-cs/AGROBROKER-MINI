import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
// Import professional icons from lucide-react
import { Settings, LogOut, UserCheck } from 'lucide-react';

export const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logoutUser } = useAuth();

  // Exactly matching the navigation matrix labels in image_26361a.png
  const navigationMatrix = [
    { label: 'Dashboard', path: '/' },
    { label: 'Farmers Registry', path: '/farmers' },
    { label: 'Commodity Inventory', path: '/products' },
    { label: 'Market Transactions', path: '/transactions' },
    { label: 'Financial Payments', path: '/payments' },
    { label: 'My Security Profile', path: '/profile' }
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-full shrink-0 border-r border-slate-800 shadow-xl z-20">
      
      {/* Brand Heading Section */}
      <div className="h-16 flex items-center justify-center bg-slate-950 font-bold text-emerald-400 text-base tracking-widest border-b border-slate-800 shrink-0">
        AGROBROKER MINI
      </div>

      {/* Navigation Links */}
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

      {/* Modernized Interactive Footer Container */}
      <div className="p-4 bg-slate-950 border-t border-slate-800 shrink-0">
        <div className="flex items-center justify-between">
          
          {/* Identity/Profile block */}
          <div className="flex items-center space-x-3 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20 shrink-0">
              <UserCheck size={16} />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 leading-none mb-0.5">User</span>
              <span className="text-xs font-semibold text-slate-200 truncate" title={user?.name || 'kirubakaran'}>
                {user?.name || 'kirubakaran'}
              </span>
            </div>
          </div>

          {/* Action Icon Controls */}
          <div className="flex items-center space-x-1 shrink-0">
            {/* Settings Symbol Link */}
            <button 
              onClick={() => navigate('/profile')}
              title="My Security Profile"
              className="p-1.5 rounded-md text-slate-400 hover:bg-slate-800 hover:text-slate-100 transition-colors cursor-pointer"
            >
              <Settings size={16} />
            </button>

            {/* Logout Symbol Link */}
            <button 
              onClick={logoutUser}
              title="Sign Out "
              className="p-1.5 rounded-md text-rose-400/80 hover:bg-rose-500/10 hover:text-rose-400 transition-colors cursor-pointer"
            >
              <LogOut size={16} />
            </button>
          </div>

        </div>
      </div>

    </aside>
  );
};