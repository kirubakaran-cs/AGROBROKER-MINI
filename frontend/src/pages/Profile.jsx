import React, { useState, useEffect, useContext } from 'react';
import { authService } from '../services/authService.js';
import { AppContext } from '../App.jsx';

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const { showToast } = useContext(AppContext);

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const fetchProfileTelemetry = async () => {
    try {
      const response = await authService.getProfile();
      if (response.success) {
        setProfile(response.data);
      }
    } catch (error) {
      showToast('Error syncing profile identity structures.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfileTelemetry();
  }, []);

  const handlePasswordInputChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm(prev => ({ ...prev, [name]: value }));
  };

  const handleChangePasswordSubmit = async (e) => {
    e.preventDefault();
    
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showToast('Password complexity matrix validation mismatch: New passwords do not align.', 'error');
      return;
    }

    setUpdating(true);
    try {
      const response = await authService.changePassword(
        passwordForm.currentPassword,
        passwordForm.newPassword
      );
      if (response.success) {
        showToast('Security credentials updated successfully.');
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      }
    } catch (error) {
      showToast(error.response?.data?.message || 'Password update rejected.', 'error');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="h-64 flex items-center justify-center">
        <div className="w-10 h-10 spinner-ring"></div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start max-w-5xl">
      {/* Identity Profile Badge Summary Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-6">
        <h3 className="text-sm font-bold tracking-wide uppercase text-slate-800 border-b border-slate-100 pb-2">Active Operator Identity Badge</h3>
        <div className="space-y-4">
          <div>
            <span className="block text-3xs font-bold uppercase tracking-wider text-slate-400">Legal Structural Name</span>
            <span className="text-base font-semibold text-slate-900">{profile?.name}</span>
          </div>
          <div>
            <span className="block text-3xs font-bold uppercase tracking-wider text-slate-400">Electronic Mail Address Vector</span>
            <span className="text-sm font-mono text-slate-700">{profile?.email}</span>
          </div>
          <div>
            <span className="block text-3xs font-bold uppercase tracking-wider text-slate-400">Infrastructure RBAC Profile Role</span>
            <span className="inline-block px-2.5 py-0.5 mt-1 bg-slate-900 text-emerald-400 border border-slate-800 text-xs font-bold font-mono rounded-md uppercase tracking-wider">
              {profile?.role}
            </span>
          </div>
          <div className="pt-2 border-t border-slate-100 text-3xs text-slate-400 font-medium font-mono">
            Node Enrolled: {new Date(profile?.createdAt).toLocaleString()}
          </div>
        </div>
      </div>

      {/* Security Credentials Modification Interface Box */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
        <h3 className="text-sm font-bold tracking-wide uppercase text-slate-800 mb-4 border-b border-slate-100 pb-2">Modify Security Credentials</h3>
        <form onSubmit={handleChangePasswordSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">Current Validation Password</label>
            <input
              type="password"
              name="currentPassword"
              required
              value={passwordForm.currentPassword}
              onChange={handlePasswordInputChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50"
              placeholder="••••••••"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">New Password Matrix Complexity Key</label>
            <input
              type="password"
              name="newPassword"
              required
              value={passwordForm.newPassword}
              onChange={handlePasswordInputChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50"
              placeholder="••••••••"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">Re-enter New Password For Alignment Validation</label>
            <input
              type="password"
              name="confirmPassword"
              required
              value={passwordForm.confirmPassword}
              onChange={handlePasswordInputChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={updating}
            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm rounded-lg transition-colors shadow-xs mt-2 cursor-pointer flex justify-center items-center gap-2"
          >
            {updating ? <div className="w-4 h-4 spinner-ring"></div> : 'Rewrite Security Bounds'}
          </button>
        </form>
      </div>
    </div>
  );
}