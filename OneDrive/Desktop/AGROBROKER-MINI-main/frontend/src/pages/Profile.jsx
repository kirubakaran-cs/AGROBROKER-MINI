import React from 'react';
import { Shield, Key, ShieldAlert, MonitorDot } from 'lucide-react';

export default function MySecurityProfile() {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <div>
        <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Security & Profile</h3>
        <p className="text-sm text-slate-500 mt-0.5">Manage session parameters, encryption protocols, and login keys</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Card Summary */}
        <div className="md:col-span-1 bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xl shadow-inner mb-3">
            KB
          </div>
          <h4 className="text-base font-bold text-slate-900">kirubakaran</h4>
          <p className="text-xs text-slate-400 font-mono mt-0.5">ID: OP-44910</p>
          
          <div className="mt-4 pt-4 border-t border-slate-100 w-full">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
              System Administrator
            </span>
          </div>
        </div>

        {/* Configurations Form Panel */}
        <div className="md:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-6">
          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Key size={16} className="text-emerald-600" />
              <span>Change Account Password</span>
            </h4>
            <div className="grid grid-cols-1 gap-3 mt-3">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Current Password</label>
                <input type="password" placeholder="••••••••" className="w-full text-sm px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">New Password</label>
                  <input type="password" placeholder="••••••••" className="w-full text-sm px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Confirm Password</label>
                  <input type="password" placeholder="••••••••" className="w-full text-sm px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20" />
                </div>
              </div>
            </div>
            <button className="mt-4 bg-[#0B132B] text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors">
              Update Credentials
            </button>
          </div>

          <hr className="border-slate-100" />

          {/* Access Metrics */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 mb-3">
              <Shield size={16} className="text-emerald-600" />
              <span>Security Audits</span>
            </h4>
            <div className="bg-slate-50 border rounded-lg p-3.5 flex items-start space-x-3">
              <MonitorDot className="text-emerald-500 mt-0.5 flex-shrink-0" size={16} />
              <div className="text-xs">
                <p className="font-semibold text-slate-800">Current Session Active</p>
                <p className="text-slate-500 mt-0.5">IP Address: 192.168.1.45 (New Delhi, India)</p>
                <p className="text-slate-400 mt-0.5">Last login verification: Today at 07:54 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}