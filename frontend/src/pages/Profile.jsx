import React from "react";
import { Shield, KeyRound, UserCheck, CalendarDays, Mail } from "lucide-react";

export default function Profile() {
  return (
    <div className="p-6 lg:p-8 bg-[#F8FAFC] min-h-screen space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">My Security Profile</h1>
        <p className="text-xs text-slate-500 mt-1">Manage active workspace validation metrics, identity badges, and session credentials.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: System Verification Info Card */}
        <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-[16px] p-6 shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <div className="h-10 w-10 bg-emerald-50 rounded-xl border border-emerald-100 text-[#10B981] flex items-center justify-center shadow-xs">
              <UserCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 tracking-tight">Active Operator Identity Badge</h3>
              <p className="text-[11px] text-slate-400">System validated credential node</p>
            </div>
          </div>

          <div className="space-y-4 text-sm">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">Legal Structural Name</span>
              <p className="font-semibold text-slate-900">kirubakaran</p>
            </div>

            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">Electronic Mail Address Vector</span>
              <p className="font-medium text-slate-600 flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-slate-400" /> vkirubakaran633@gmail.com
              </p>
            </div>

            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">Infrastructure RBAC Profile Role</span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md font-bold text-[10px] bg-slate-900 text-[#10B981] uppercase tracking-wider mt-1 border border-slate-800">
                Broker Account
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 text-[11px] text-slate-400 font-mono flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" /> Node Enrolled: 28/06/2026, 11:57:49
          </div>
        </div>

        {/* Right Side: Security Credentials Update Form */}
        <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-[16px] p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-2 mb-2">
            <KeyRound className="h-4 w-4 text-slate-400" />
            <h3 className="text-xs font-bold tracking-wider uppercase text-slate-400">Modify Security Credentials</h3>
          </div>

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Current Validation Password</label>
              <input type="password" placeholder="••••••••••••" className="w-full bg-slate-50/50 border border-slate-200 rounded-[8px] p-2.5 text-xs font-mono focus:outline-none focus:border-slate-400" />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase tracking-wide text-slate-500">New Password Matrix Complexity Key</label>
              <input type="password" placeholder="••••••••••••" className="w-full bg-slate-50/50 border border-slate-200 rounded-[8px] p-2.5 text-xs font-mono focus:outline-none focus:border-slate-400" />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Re-enter New Password For Alignment Validation</label>
              <input type="password" placeholder="••••••••••••" className="w-full bg-slate-50/50 border border-slate-200 rounded-[8px] p-2.5 text-xs font-mono focus:outline-none focus:border-slate-400" />
            </div>
          </div>

          <button className="w-full sm:w-auto px-5 py-3 bg-[#0F172A] hover:bg-slate-800 text-white font-bold rounded-[10px] text-xs tracking-wide transition-all shadow-sm cursor-pointer ml-auto block">
            Rewrite Security Bounds
          </button>
        </div>
      </div>
    </div>
  );
}