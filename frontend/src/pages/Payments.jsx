import React, { useState } from "react";
import { Plus, Download, Search, CheckCircle, AlertOctagon, HelpCircle } from "lucide-react";

const initialPayments = [
  { id: "PAY-0001", date: "2026-06-10", party: "Green Traders", type: "received", method: "bank", ref: "REF319706", amount: 145000, status: "pending" },
  { id: "PAY-0002", date: "2026-05-04", party: "Green Traders", type: "paid", method: "cheque", ref: "REF235085", amount: 124000, status: "cleared" },
  { id: "PAY-0003", date: "2026-06-21", party: "Suresh Gupta", type: "received", method: "cheque", ref: "REF893173", amount: 59000, status: "failed" },
  { id: "PAY-0004", date: "2026-06-07", party: "Sunrise Traders", type: "paid", method: "upi", ref: "REF108309", amount: 121000, status: "cleared" },
  { id: "PAY-0005", date: "2026-06-01", party: "Amit Gupta", type: "paid", method: "cash", ref: "REF581954", amount: 164000, status: "cleared" },
  { id: "PAY-0006", date: "2026-05-05", party: "Ramesh Kumar", type: "received", method: "upi", ref: "REF558757", amount: 131000, status: "cleared" },
  { id: "PAY-0007", date: "2026-05-16", party: "Priya Verma", type: "paid", method: "cash", ref: "REF615513", amount: 201000, status: "cleared" },
  { id: "PAY-0008", date: "2026-06-04", party: "Vijay Yadav", type: "received", method: "upi", ref: "REF289998", amount: 104000, status: "pending" },
  { id: "PAY-0009", date: "2026-05-11", party: "Ramesh Sharma", type: "paid", method: "bank", ref: "REF392267", amount: 121000, status: "failed" },
  { id: "PAY-0010", date: "2026-06-21", party: "Kavita Naidu", type: "paid", method: "cheque", ref: "REF770973", amount: 10000, status: "failed" },
];

export default function Payments() {
  const [payments] = useState(initialPayments);
  const [query, setQuery] = useState("");

  const filtered = payments.filter(p => p.party.toLowerCase().includes(query.toLowerCase()) || p.id.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">Payments Ledger</h1>
          <p className="text-xs text-slate-500 mt-0.5">{payments.length} audited cash book settlements</p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-[8px] text-xs transition-colors cursor-pointer">
            <Download className="h-3.5 w-3.5 text-slate-400" /> Export CSV
          </button>
          <button className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#10B981] hover:bg-emerald-600 text-white font-semibold rounded-[8px] text-xs transition-all cursor-pointer shadow-xs">
            <Plus className="h-3.5 w-3.5" /> Record Payment
          </button>
        </div>
      </div>

      <div className="relative max-w-md bg-white rounded-[8px] shadow-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-3.5 w-3.5 pointer-events-none" />
        <input 
          type="text" 
          placeholder="Filter ledger files by entity party or reference ID..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-1.5 bg-white border border-slate-200 rounded-[8px] text-xs focus:outline-none focus:border-slate-400 transition-all text-slate-700"
        />
      </div>

      <div className="bg-white border border-[#E2E8F0] rounded-[12px] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-slate-50/70 border-b border-[#E2E8F0] text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="p-3.5 pl-6">Voucher ID</th>
                <th className="p-3.5">Settlement Date</th>
                <th className="p-3.5">Associated Counterparty</th>
                <th className="p-3.5 text-center">Direction Type</th>
                <th className="p-3.5 uppercase text-[10px]">Method</th>
                <th className="p-3.5 font-mono text-[10px]">Reference Code</th>
                <th className="p-3.5 text-right">Settlement Amount</th>
                <th className="p-3.5 text-center pr-6">Clearing Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-600">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="p-3.5 pl-6 font-mono font-semibold text-slate-400 text-[11px]">{p.id}</td>
                  <td className="p-3.5 font-mono text-slate-500">{p.date}</td>
                  <td className="p-3.5 font-bold text-slate-900">{p.party}</td>
                  <td className="p-3.5 text-center">
                    <span className={`inline-flex px-2 py-0.5 rounded-[4px] text-[10px] font-bold uppercase ${
                      p.type === "received" ? "bg-emerald-50 text-[#10B981]" : "bg-slate-100 text-slate-600"
                    }`}>
                      {p.type}
                    </span>
                  </td>
                  <td className="p-3.5 text-slate-500 capitalize">{p.method}</td>
                  <td className="p-3.5 font-mono text-slate-400 text-[11px]">{p.ref}</td>
                  <td className={`p-3.5 text-right font-bold font-mono text-sm ${
                    p.status === "failed" ? "text-slate-400 line-through decoration-slate-300" : p.type === "received" ? "text-[#10B981]" : "text-[#EF4444]"
                  }`}>
                    ₹{p.amount.toLocaleString("en-IN")}
                  </td>
                  <td className="p-3.5 text-center pr-6">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                      p.status === "cleared" ? "bg-emerald-50 text-[#22C55E]" :
                      p.status === "pending" ? "bg-slate-100 text-slate-500" : "bg-rose-50 text-[#EF4444]"
                    }`}>
                      {p.status === "cleared" ? <CheckCircle className="h-3 w-3" /> :
                       p.status === "failed" ? <AlertOctagon className="h-3 w-3" /> : <HelpCircle className="h-3 w-3" />}
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}