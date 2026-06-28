import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/authService.js';
import { AppContext } from '../App.jsx';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('BROKER');
  const [loading, setLoading] = useState(false);
  const { showToast } = useContext(AppContext);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      showToast('All administrative registration parameters must be populated.', 'error');
      return;
    }

    setLoading(true);
    try {
      const response = await authService.register(name, email, password, role);
      if (response.success) {
        showToast('Registration complete. Profile safely generated inside master access listings.');
        navigate('/login');
      } else {
        showToast(response.message || 'Account submission rejected.', 'error');
      }
    } catch (error) {
      showToast(error.response?.data?.message || 'Parsing failure during server pipeline transaction.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 border border-slate-200">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Operator Provisioning</h2>
          <p className="text-sm text-slate-500 mt-1">Instantiate new access token within system limits</p>
        </div>
        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Full Legal Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm bg-slate-50"
              placeholder="John Doe"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">System Email Account</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm bg-slate-50"
              placeholder="john@agrobroker.com"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Password Complexity Key</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm bg-slate-50"
              placeholder="••••••••"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Security Clearances / Role Profile</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm bg-slate-50"
            >
              <option value="BROKER">Standard Broker Operational Tier</option>
              <option value="STAFF">Data Registry Intake Staff</option>
              <option value="ADMIN">System Infrastructure Administrator</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-lg text-sm transition-colors mt-2 flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? <div className="w-4 h-4 spinner-ring"></div> : 'Register Profile Metrics'}
          </button>
        </form>
        <div className="mt-6 text-center text-xs text-slate-500">
          Already configured on this terminal?{' '}
          <Link to="/login" className="text-emerald-600 font-semibold hover:underline">
            Sign In Node
          </Link>
        </div>
      </div>
    </div>
  );
}