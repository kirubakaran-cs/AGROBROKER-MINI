import React from 'react';
import { CreditCard, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';

const mockPayments = [
  { id: 'PAY-0021', recipient: 'Amit Gupta', bank: 'SBI (*4412)', amount: '₹45,200', method: 'IMPS Direct', status: 'Completed' },
  { id: 'PAY-0022', recipient: 'Priya Verma', bank: 'HDFC (*9821)', amount: '₹1,12,000', method: 'NEFT Transfer', status: 'Processing' },
  { id: 'PAY-0023', recipient: 'Ramesh Patel', bank: 'ICICI (*0041)', amount: '₹76,400', method: 'IMPS Direct', status: 'Completed' },
];

export default function FinancialPayments() {
  return (
    <div className="p-8 max-w-7xl w-full mx-auto space-y-6">
      <div>
        <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Financial Payments</h3>
        <p className="text-sm text-slate-500 mt-0.5">Disbursement records, clearing history, and payout ledger controls</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="py-3 px-4">Payment Ref</th>
              <th className="py-3 px-4">Recipient</th>
              <th className="py-3 px-4">Settlement Account</th>
              <th className="py-3 px-4">Amount</th>
              <th className="py-3 px-4">Routing Method</th>
              <th className="py-3 px-4 text-center">Transfer Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {mockPayments.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="py-4 px-4 font-mono text-xs text-slate-400 font-bold">{p.id}</td>
                <td className="py-4 px-4 font-medium text-slate-900">{p.recipient}</td>
                <td className="py-4 px-4 text-slate-600 font-mono text-xs">{p.bank}</td>
                <td className="py-4 px-4 font-bold text-slate-900">{p.amount}</td>
                <td className="py-4 px-4 text-slate-500 text-xs">{p.method}</td>
                <td className="py-4 px-4 text-center">
                  <span className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-md text-xs font-medium border ${
                    p.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-blue-50 text-blue-700 border-blue-200'
                  }`}>
                    {p.status === 'Completed' ? <CheckCircle2 size={12} /> : <Clock size={12} />}
                    <span>{p.status}</span>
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