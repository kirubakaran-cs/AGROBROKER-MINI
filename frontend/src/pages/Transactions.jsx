import React, { useState } from "react";
import { Plus, Download, Search, CheckCircle2, Clock } from "lucide-react";

const initialTransactions = [
  { id: "TXN-0001", date: "2026-05-13", farmer: "Ramesh Reddy", wholesaler: "Sunrise Traders", product: "Wheat - Premium", qty: 105, rate: 3129, total: 328545, commission: 8214, status: "completed" },
  { id: "TXN-0002", date: "2026-06-10", farmer: "Manoj Patel", wholesaler: "Golden Traders", product: "Wheat - Economy", qty: 11, rate: 2216, total: 24376, commission: 609, status: "completed" },
  { id: "TXN-0003", date: "2026-06-17", farmer: "Sunita Reddy", wholesaler: "Golden Traders", product: "Pulses - Economy", qty: 31, rate: 2432, total: 75392, commission: 1885, status: "completed" },
  { id: "TXN-0004", date: "2026-05-09", farmer: "Ramesh Choudhary", wholesaler: "Green Traders", product: "Cotton - Economy", qty: 30, rate: 3894, total: 116820, commission: 2921, status: "pending" },
  { id: "TXN-0005", date: "2026-05-07", farmer: "Kavita Naidu", wholesaler: "Ganga Traders", product: "Soybean - Standard", qty: 20, rate: 2250, total: 45000, commission: 1125, status: "completed" },
  { id: "TXN-0006", date: "2026-05-18", farmer: "Priya Sharma", wholesaler: "Annapurna Traders", product: "Cotton - Premium", qty: 95, rate: 2617, total: 248615, commission: 6215, status: "completed" },
  { id: "TXN-0007", date: "2026-05-20", farmer: "Vijay Yadav", wholesaler: "Krishna Traders", product: "Pulses - Premium", qty: 119, rate: 2732, total: 325108, commission: 8128, status: "pending" },
  { id: "TXN-0008", date: "2026-05-09", farmer: "Priya Verma", wholesaler: "Annapurna Traders", product: "Mustard - Economy", qty: 90, rate: 3225, total: 290250, commission: 7256, status: "pending" },
  { id: "TXN-0009", date: "2026-06-02", farmer: "Manoj Gupta", wholesaler: "Sunrise Traders", product: "Maize - Premium", qty: 121, rate: 2308, total: 279268, commission: 6982, status: "completed" },
  { id: "TXN-0010", date: "2026-05-13", farmer: "Manoj Verma", wholesaler: "Ganga Traders", product: "Cotton - Standard", qty: 12, rate: 3373, total: 40476, commission: 1012, status: "pending" },
];

export default function Transactions() {
  const [txns] = useState(initialTransactions);
  const [query, setQuery] = useState("");

  const filtered = txns.filter(t => t.farmer.toLowerCase().includes(query.toLowerCase()) || t.id.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">Market Deals</h1>
          <p className="text-xs text-slate-500 mt-0.5">{txns.length} total brokered deals</p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-[8px] text-xs transition-colors cursor-pointer">
            <Download className="h-3.5 w-3.5 text-slate-400" /> Export CSV
          </button>
          <button className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#10B981] hover:bg-emerald-600 text-white font-semibold rounded-[8px] text-xs transition-all cursor-pointer shadow-xs">
            <Plus className="h-3.5 w-3.5" /> New Transaction
          </button>
        </div>
      </div>

      <div className="relative max-w-md bg-white rounded-[8px] shadow-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-3.5 w-3.5 pointer-events-none" />
        <input 
          type="text" 
          placeholder="Filter brokered tracking nodes..."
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
                <th className="p-3.5 pl-6">ID</th>
                <th className="p-3.5">Execution Date</th>
                <th className="p-3.5">Farmer Node</th>
                <th className="p-3.5">Wholesaler Node</th>
                <th className="p-3.5">Product Variant</th>
                <th className="p-3.5 text-right">Qty</th>
                <th className="p-3.5 text-right">Rate</th>
                <th className="p-3.5 text-right">Gross Total</th>
                <th className="p-3.5 text-right text-emerald-600">Broker Comm.</th>
                <th className="p-3.5 text-center pr-6">Status Matrix</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-600">
              {filtered.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="p-3.5 pl-6 font-mono font-semibold text-slate-400 text-[11px]">{t.id}</td>
                  <td className="p-3.5 font-mono text-slate-500">{t.date}</td>
                  <td className="p-3.5 font-bold text-slate-900">{t.farmer}</td>
                  <td className="p-3.5 font-semibold text-slate-700">{t.wholesaler}</td>
                  <td className="p-3.5 text-slate-500">{t.product}</td>
                  <td className="p-3.5 text-right font-mono font-bold text-slate-800">{t.qty}</td>
                  <td className="p-3.5 text-right font-mono text-slate-400">₹{t.rate.toLocaleString("en-IN")}</td>
                  <td className="p-3.5 text-right font-bold font-mono text-slate-900">₹{t.total.toLocaleString("en-IN")}</td>
                  <td className="p-3.5 text-right font-bold font-mono text-emerald-600 bg-emerald-50/30">₹{t.commission.toLocaleString("en-IN")}</td>
                  <td className="p-3.5 text-center pr-6">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-tight border ${
                      t.status === "completed" 
                        ? "bg-emerald-50 text-[#22C55E] border-emerald-200/50" 
                        : "bg-amber-50 text-[#F59E0B] border-amber-200/50"
                    }`}>
                      {t.status === "completed" ? <CheckCircle2 className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                      {t.status}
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