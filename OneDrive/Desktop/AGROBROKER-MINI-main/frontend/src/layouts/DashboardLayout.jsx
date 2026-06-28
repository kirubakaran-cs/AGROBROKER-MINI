import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Store, ShoppingBag, Layers, Truck, Landmark, Wallet, FileText, Settings, User, LogOut } from 'lucide-react';

// Unified Navigation Configuration matching your exact file hierarchy
const navigation = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Farmers', path: '/farmers', icon: Users },
  { name: 'Wholesalers', path: '/wholesalers', icon: Store },
  { name: 'Products', path: '/products', icon: ShoppingBag },
  { name: 'Inventory', path: '/inventory', icon: Layers },
  { name: 'Distribution', path: '/distribution', icon: Truck },
  { name: 'Transactions', path: '/transactions', icon: Landmark },
  { name: 'Payments', path: '/payments', icon: Wallet },
];

const insightNav = [
  { name: 'Reports', path: '/reports', icon: FileText },
  { name: 'Analytics', path: '/analytics', icon: Settings },
];

export default function DashboardLayout({ children }) {
  const location = useLocation();

  return (
    <div className="flex h-screen bg-[#F8FAFC]">
      {/* Premium Dark Sidebar */}
      <aside className="w-64 bg-[#0F172A] text-slate-400 flex flex-col justify-between border-r border-slate-800 shrink-0">
        <div>
          {/* Logo Brand Header */}
          <div className="h-16 flex items-center px-6 gap-2.5 border-b border-slate-800/50">
            <div className="h-8 w-8 bg-[#10B981] rounded-lg flex items-center justify-center text-white font-bold">
              A
            </div>
            <div>
              <span className="text-white font-bold text-sm tracking-wide block">AGROBROKER</span>
              <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Brokerage ERP</span>
            </div>
          </div>

          {/* Nav Links mapping directly to your pages/ directory */}
          <nav className="p-4 space-y-6">
            <div>
              <span className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-2">Operations</span>
              <div className="space-y-1">
                {navigation.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      className={`flex items-center gap-3 px-3 py-2 rounded-[10px] text-sm font-medium transition-all ${
                        isActive ? 'bg-[#10B981] text-white' : 'hover:bg-slate-800/60 hover:text-white'
                      }`}
                    >
                      <item.icon className="h-4 w-4" /> {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-2">Insights</span>
              <div className="space-y-1">
                {insightNav.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      className={`flex items-center gap-3 px-3 py-2 rounded-[10px] text-sm font-medium transition-all ${
                        isActive ? 'bg-[#10B981] text-white' : 'hover:bg-slate-800/60 hover:text-white'
                      }`}
                    >
                      <item.icon className="h-4 w-4" /> {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          </nav>
        </div>

        {/* Account Controls */}
        <div className="p-4 border-t border-slate-800/50 space-y-1 bg-slate-950/20">
          <Link to="/settings" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-[10px] hover:bg-slate-800 hover:text-white transition-all">
            <Settings className="h-4 w-4" /> Settings
          </Link>
          <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-[10px] text-rose-400 hover:bg-rose-500/10 transition-all cursor-pointer">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Primary viewport content context frame */}
      <div className="flex-1 flex flex-col overflow-y-auto">
        {children}
      </div>
    </div>
  );
}