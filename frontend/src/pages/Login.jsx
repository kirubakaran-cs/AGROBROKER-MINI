import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/authService.js';
import { AppContext } from '../App.jsx';

export default function Login({ setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { showToast } = useContext(AppContext);
  const navigate = useNavigate();

  const handleFormSubmission = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      showToast('Please insert valid authentication records in all fields.', 'error');
      return;
    }

    setLoading(true);
    try {
      const response = await authService.login(email, password);
      if (response.success) {
        setUser(response.data.user);
        showToast('Authentication passed. Workspace session successfully mounted.');
        navigate('/');
      } else {
        showToast(response.message || 'Verification credentials rejected.', 'error');
      }
    } catch (error) {
      showToast(error.response?.data?.message || 'Network interface connection timeout.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl overflow-hidden p-8 border border-slate-200">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">AGROBROKER-MINI ERP</h2>
          <p className="text-sm text-slate-500 mt-1">Provide secure identity credentials to initiate terminal</p>
        </div>
        <form onSubmit={handleFormSubmission} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Operator Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm bg-slate-50"
              placeholder="operator@agrobroker.com"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Security Token Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm bg-slate-50"
              placeholder="••••••••"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg text-sm transition-colors mt-2 flex items-center justify-center gap-2 cursor-pointer disabled:bg-emerald-400 disabled:cursor-not-allowed"
          >
            {loading ? <div className="w-4 h-4 spinner-ring !border-t-white"></div> : 'Validate & Open Terminal'}
          </button>
        </form>
        <div className="mt-6 text-center text-xs text-slate-500">
          New broker node instantiation?{' '}
          <Link to="/register" className="text-emerald-600 font-semibold hover:underline">
            Register System Account
          </Link>
        </div>
      </div>
    </div>
  );
}