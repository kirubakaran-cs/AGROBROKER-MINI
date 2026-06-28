import React, { useState } from "react";
import { Plus, Download, Search, CheckCircle2, XCircle, SlidersHorizontal, ChevronLeft, ChevronRight } from "lucide-react";

const initialFarmers = [
  { id: "FRM-0001", name: "Rahul Patel", phone: "+91 98765 43210", village: "Village 136", state: "Maharashtra", crop: "Wheat", land: 33, joined: "2026-04-21", status: "active" },
  { id: "FRM-0002", name: "Amit Gupta", phone: "+91 96016 72413", village: "Village 191", state: "UP", crop: "Maize", land: 22, joined: "2025-02-19", status: "active" },
  { id: "FRM-0003", name: "Priya Verma", phone: "+91 93415 73600", village: "Village 155", state: "Maharashtra", crop: "Sugarcane", land: 14, joined: "2025-06-14", status: "active" },
  { id: "FRM-0004", name: "Priya Verma", phone: "+91 92979 45758", village: "Village 79", state: "Maharashtra", crop: "Rice", land: 3, joined: "2026-01-16", status: "active" },
  { id: "FRM-0005", name: "Sunita Reddy", phone: "+91 92327 26150", village: "Village 126", state: "Rajasthan", crop: "Maize", land: 33, joined: "2025-02-25", status: "active" },
  { id: "FRM-0006", name: "Vijay Singh", phone: "+91 97032 99774", village: "Village 93", state: "UP", crop: "Sugarcane", land: 35, joined: "2025-06-01", status: "active" },
  { id: "FRM-0007", name: "Ramesh Patel", phone: "+91 95047 36678", village: "Village 122", state: "Punjab", crop: "Pulses", land: 31, joined: "2025-02-18", status: "active" },
  { id: "FRM-0008", name: "Ramesh Choudhary", phone: "+91 92672 14686", village: "Village 143", state: "MP", crop: "Wheat", land: 3, joined: "2025-09-28", status: "active" },
  { id: "FRM-0009", name: "Sanjay Reddy", phone: "+91 97265 23946", village: "Village 94", state: "Rajasthan", crop: "Sugarcane", land: 34, joined: "2026-06-01", status: "active" },
  { id: "FRM-00010", name: "Deepak Reddy", phone: "+91 97449 98996", village: "Village 163", state: "Karnataka", crop: "Soybean", land: 7, joined: "2026-05-29", status: "inactive" },
];

export default function Farmers() {
  const [farmers] = useState(initialFarmers);
  const [statusFilter, setStatusFilter] = useState("all");
  const [query, setQuery] = useState("");

  const filteredFarmers = farmers.filter(f => {
    const matchesStatus = statusFilter === "all" || f.status === statusFilter;
    const matchesQuery = f.name.toLowerCase().includes(query.toLowerCase()) || f.id.toLowerCase().includes(query.toLowerCase()) || f.crop.toLowerCase().includes(query.toLowerCase());
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Title Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">Farmer Management</h1>
          <p className="text-xs text-slate-500 mt-0.5">{filteredFarmers.length} registered farmers</p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-[8px] text-xs transition-colors cursor-pointer">
            <Download className="h-3.5 w-3.5 text-slate-400" /> Export CSV
          </button>
          <button className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#10B981] hover:bg-emerald-600 text-white font-semibold rounded-[8px] text-xs transition-all cursor-pointer shadow-xs">
            <Plus className="h-3.5 w-3.5" /> Add Farmer
          </button>
        </div>
      </div>

      {/* Control Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-[10px] border border-[#E2E8F0] shadow-xs">
        <div className="flex flex-1 items-center gap-2 max-w-md">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-3.5 w-3.5" />
            <input 
              type="text" 
              placeholder="Search by name, crop, reference ID..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-[6px] text-xs focus:outline-none focus:border-slate-400 transition-all text-slate-700"
            />
          </div>
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-[6px] text-xs font-semibold text-slate-600 focus:outline-none focus:border-slate-400 transition-colors"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active Only</option>
            <option value="inactive">Inactive Only</option>
          </select>
        </div>
        <button className="p-1.5 border border-slate-200 hover:bg-slate-50 rounded-[6px] text-slate-500 transition-colors cursor-pointer">
          <SlidersHorizontal className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Enterprise Premium Table UI */}
      <div className="bg-white border border-[#E2E8F0] rounded-[12px] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-slate-50/70 border-b border-[#E2E8F0] text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="p-3.5 pl-6">ID</th>
                <th className="p-3.5">Name</th>
                <th className="p-3.5">Phone Number</th>
                <th className="p-3.5">Village Node</th>
                <th className="p-3.5">State Context</th>
                <th className="p-3.5">Assigned Crop</th>
                <th className="p-3.5 text-right">Land Area</th>
                <th className="p-3.5 text-center">Registration</th>
                <th className="p-3.5 text-center pr-6">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-600">
              {filteredFarmers.map((farmer) => (
                <tr key={farmer.id} className="hover:bg-slate-50/60 transition-colors group">
                  <td className="p-3.5 pl-6 font-mono font-semibold text-slate-400 text-[11px]">{farmer.id}</td>
                  <td className="p-3.5 font-bold text-slate-900">{farmer.name}</td>
                  <td className="p-3.5 font-mono text-slate-500 font-normal">{farmer.phone}</td>
                  <td className="p-3.5 text-slate-600">{farmer.village}</td>
                  <td className="p-3.5 text-slate-500">{farmer.state}</td>
                  <td className="p-3.5">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-[4px] bg-slate-100 text-slate-700 font-semibold text-[10px]">
                      {farmer.crop}
                    </span>
                  </td>
                  <td className="p-3.5 text-right font-mono font-bold text-slate-800">{farmer.land} acres</td>
                  <td className="p-3.5 text-center font-mono text-slate-400 text-[11px]">{farmer.joined}</td>
                  <td className="p-3.5 text-center pr-6">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                      farmer.status === "active" ? "bg-emerald-50 text-[#22C55E]" : "bg-slate-100 text-slate-500"
                    }`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${farmer.status === "active" ? "bg-[#22C55E]" : "bg-slate-400"}`} />
                      {farmer.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Minimal Vercel-style pagination bar */}
        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/40 text-xs text-slate-500 font-medium">
          <span>Showing 1-{filteredFarmers.length} of {filteredFarmers.length} files</span>
          <div className="flex items-center gap-1.5">
            <button disabled className="p-1.5 border border-slate-200 bg-white rounded-[6px] text-slate-300 transition-colors">
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button disabled className="p-1.5 border border-slate-200 bg-white rounded-[6px] text-slate-300 transition-colors">
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}