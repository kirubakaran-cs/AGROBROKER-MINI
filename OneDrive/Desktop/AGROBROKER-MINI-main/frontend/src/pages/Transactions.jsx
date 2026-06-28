import React from 'react';
import { ArrowUpRight, ArrowDownLeft, FileText, ExternalLink } from 'lucide-react';

const mockTx = [
  { id: 'TXN-9081', farmer: 'Rahul Patel', crop: 'Wheat', type: 'Sell', value: '₹1,42,000', date: '2026-06-25', contract: 'Verified' },
  { id: 'TXN-9082', farmer: 'Sunita Reddy', crop: 'Maize', type: 'Sell', value: '₹89,500', date: '2026-06-24', contract: 'Verified' },
  { id: 'TXN-9083', farmer: 'Vijay Singh', crop: 'Sugarcane', type: 'Procure', value: '₹3,10,000', date: '2026-06-22', contract: 'Pending Approval' },
];

export default function MarketTransactions() {
  return (
    <div className="p-8 max-w-7xl w-full mx-auto space-y-6">
      <div>
        <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Market Transactions</h3>
        <p className="text-sm text-slate-500 mt-0.5">Bilateral procurement contracts and active trade clearing sheets</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="py-3 px-4">Transaction ID</th>
              <th className="py-3 px-4">Counterparty / Farmer</th>
              <th className="py-3 px-4">Commodity</th>
              <th className="py-3 px-4">Type</th>
              <th className="py-3 px-4">Deal Value</th>
              <th className="py-3 px-4">Execution Date</th>
              <th className="py-3 px-4">Contract Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {mockTx.map((tx) => (
              <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="py-4 px-4 font-mono text-xs font-semibold text-slate-900">{tx.id}</td>
                <td className="py-4 px-4 font-medium text-slate-800">{tx.farmer}</td>
                <td className="py-4 px-4">{tx.crop}</td>
                <td className="py-4 px-4">
                  <span className={`inline-flex items-center space-x-1 font-medium ${tx.type === 'Sell' ? 'text-emerald-600' : 'text-blue-600'}`}>
                    {tx.type === 'Sell' ? <ArrowUpRight size={14} /> : <ArrowDownLeft size={14} />}
                    <span>{tx.type}</span>
                  </span>
                </td>
                <td className="py-4 px-4 font-semibold text-slate-900">{tx.value}</td>
                <td className="py-4 px-4 text-slate-500">{tx.date}</td>
                <td className="py-4 px-4">
                  <span className={`text-xs px-2 py-1 rounded font-medium ${tx.contract === 'Verified' ? 'bg-slate-100 text-slate-700' : 'bg-amber-100 text-amber-800'}`}>
                    {tx.contract}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}