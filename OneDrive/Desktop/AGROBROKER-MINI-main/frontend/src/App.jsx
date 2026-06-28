import React, { createContext, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useNavigate, useLocation } from 'react-router-dom';
import { authService } from './services/authService.js';


// Import Pages
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Farmers from './pages/Farmers.jsx';
import AddFarmer from './pages/AddFarmer.jsx';
import EditFarmer from './pages/EditFarmer.jsx';
import Products from './pages/Products.jsx';
import AddProduct from './pages/AddProduct.jsx';
import EditProduct from './pages/EditProduct.jsx';
import Transactions from './pages/Transactions.jsx';
import Payments from './pages/Payments.jsx';
import Profile from './pages/Profile.jsx';
import NotFound from './pages/NotFound.jsx';
import ForgotPassword from "./pages/ForgotPassword";



// Core Application Context Setup
export const AppContext = createContext(null);

// Route Protection Enforcer Component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('agrobroker_token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

// Global Application Master Wrapper Route Shell
function LayoutWrapper() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(authService.getCurrentUser());

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    navigate('/login');
  };

  const menuItems = [
    { label: 'Dashboard', path: '/' },
    { label: 'Farmers Registry', path: '/farmers' },
    { label: 'Commodity Inventory', path: '/products' },
    { label: 'Market Transactions', path: '/transactions' },
    { label: 'Financial Payments', path: '/payments' },
    { label: 'My Security Profile', path: '/profile' },
  ];

  // Bypass application layout shell during authentication flows
  if (['/login', '/register'].includes(location.pathname)) {
    return <Routes>
      <Route path="/login" element={<Login setUser={setUser} />} />
      <Route path="/register" element={<Register />} />
    </Routes>;
  }

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      {/* Structural Sidebar Component */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0">
        <div className="h-16 flex items-center justify-center bg-slate-950 font-bold text-emerald-400 text-lg tracking-wider border-b border-slate-800">
          AGROBROKER MINI
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto custom-scrollbar">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-emerald-600 text-white font-semibold' 
                    : 'hover:bg-slate-800 hover:text-slate-100'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex flex-col gap-2">
          <div className="text-xs px-2 text-slate-400 truncate">
            User: <span className="text-slate-200 font-medium">{user?.name || 'Operator'}</span>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full text-left px-4 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-950/40 hover:text-rose-300 rounded-md transition-colors"
          >
            Sign Out Session
          </button>
        </div>
      </aside>

      {/* Main Operational Window Canvas */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <h1 className="font-semibold text-slate-800 text-lg">
            {menuItems.find(m => m.path === location.pathname || (m.path !== '/' && location.pathname.startsWith(m.path)))?.label || 'ERP Management Portal'}
          </h1>
          <div className="text-sm text-slate-500 font-medium">
            System Date: {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </header>
        
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <Routes>
            <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/farmers" element={<ProtectedRoute><Farmers /></ProtectedRoute>} />
            <Route path="/farmers/add" element={<ProtectedRoute><AddFarmer /></ProtectedRoute>} />
            <Route path="/farmers/edit/:id" element={<ProtectedRoute><EditFarmer /></ProtectedRoute>} />
            <Route path="/products" element={<ProtectedRoute><Products /></ProtectedRoute>} />
            <Route path="/products/add" element={<ProtectedRoute><AddProduct /></ProtectedRoute>} />
            <Route path="/products/edit/:id" element={<ProtectedRoute><EditProduct /></ProtectedRoute>} />
            <Route path="/transactions" element={<ProtectedRoute><Transactions /></ProtectedRoute>} />
            <Route path="/payments" element={<ProtectedRoute><Payments /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  const [globalToast, setGlobalToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setGlobalToast({ message, type });
  };

  useEffect(() => {
    if (globalToast) {
      const timer = setTimeout(() => setGlobalToast(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [globalToast]);

  return (
    <AppContext.Provider value={{ showToast }}>
      <BrowserRouter>
        <LayoutWrapper />
      </BrowserRouter>

      {/* Micro Global Notification Engine component banner */}
      {globalToast && (
        <div className={`fixed bottom-5 right-5 px-6 py-3.5 rounded-lg shadow-xl text-white font-medium text-sm transition-all duration-300 z-50 border transform translate-y-0 ${
          globalToast.type === 'error' 
            ? 'bg-rose-600 border-rose-500 shadow-rose-900/10' 
            : 'bg-emerald-600 border-emerald-500 shadow-emerald-900/10'
        }`}>
          {globalToast.message}
        </div>
      )}
    </AppContext.Provider>
  );
}