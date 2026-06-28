import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import {
  Settings,
  LogOut,
  UserCheck,
} from 'lucide-react';

export const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logoutUser } = useAuth();

  const navigationMatrix = [
    { label: 'Dashboard', path: '/' },
    { label: 'Farmers Registry', path: '/farmers' },
    { label: 'Commodity Inventory', path: '/products' },
    { label: 'Market Transactions', path: '/transactions' },
    { label: 'Financial Payments', path: '/payments' },
    { label: 'My Security Profile', path: '/profile' },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-full border-r border-slate-800">

      {/* Logo */}
      <div className="h-16 flex items-center justify-center border-b border-slate-800 bg-slate-950">
        <h1 className="text-xl font-bold tracking-wider text-emerald-400">
          AGROBROKER MINI
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigationMatrix.map((item) => {
          const active =
            location.pathname === item.path ||
            (item.path !== '/' && location.pathname.startsWith(item.path));

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`block rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                active
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-800 bg-slate-950 p-4">

        {/* User */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
            <UserCheck
              size={18}
              className="text-emerald-400"
            />
          </div>

          <div className="flex-1">
            <p className="text-xs text-slate-500 uppercase">
              Logged in as
            </p>

            <p className="font-semibold text-white">
              {user?.name || "Kirubakaran"}
            </p>
          </div>

          <button
            onClick={() => navigate('/profile')}
            className="p-2 rounded-lg hover:bg-slate-800 transition"
            title="Profile"
          >
            <Settings
              size={18}
              className="text-slate-400"
            />
          </button>
        </div>

        {/* Logout Button */}
        <button
          onClick={logoutUser}
          className="w-full flex items-center justify-center gap-2 rounded-lg bg-red-600 hover:bg-red-700 text-white py-3 font-semibold transition-all duration-200"
        >
          <LogOut size={18} />
          Logout
        </button>

      </div>

    </aside>
  );
};