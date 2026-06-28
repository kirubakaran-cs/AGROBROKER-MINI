import React, { useState, useEffect, useContext } from 'react';
import API from '../api/axios.js';
import { AppContext } from '../App.jsx';

export default function Dashboard() {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useContext(AppContext);

  useEffect(() => {
    const fetchDashboardTelemetry = async () => {
      try {
        const response = await API.get('/dashboard/metrics');
        if (response.data?.success) {
          setMetrics(response.data.data);
        }
      } catch (error) {
        showToast('Telemetry collection failure across core endpoints.', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardTelemetry();
  }, []);

  if (loading) {
    return (
      <div className="h-64 flex items-center justify-center">
        <div className="w-10 h-10 spinner-ring"></div>
      </div>
    );
  }

  const cards = [
    { label: 'Registered Farmers', value: metrics?.counters?.totalFarmers || 0, color: 'border-l-blue-600' },
    { label: 'Active Asset Typologies', value: metrics?.counters?.totalProducts || 0, color: 'border-l-indigo-600' },
    { label: 'Gross Volume Moved', value: `${(metrics?.counters?.totalVolumeTraded || 0).toLocaleString()} KG`, color: 'border-l-amber-600' },
    { label: 'Gross Clearing Value', value: `₹${(metrics?.counters?.grossTradeValue || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, color: 'border-l-emerald-600' },
    { label: 'Net Commision Profit Margin', value: `₹${(metrics?.counters?.netCommissionProfit || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, color: 'border-l-teal-600 text-teal-700' },
    { label: 'Total Capital Disbursed', value: `₹${(metrics?.counters?.fundsDisbursed || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, color: 'border-l-purple-600' }
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Metrics Counters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((c, idx) => (
          <div key={idx} className={`bg-white p-6 rounded-xl shadow-xs border border-slate-200 border-l-4 ${c.color}`}>
            <div className="text-xs font-semibold tracking-wider text-slate-500 uppercase">{c.label}</div>
            <div className="text-2xl font-bold text-slate-900 mt-2 tracking-tight">{c.value}</div>
          </div>
        ))}
      </div>

      {/* Recent Ledger Logs Section */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/70">
          <h3 className="font-bold text-slate-800 text-sm tracking-wide uppercase">Real-Time Operational Market Feed</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-100 text-slate-600 font-semibold border-b border-slate-200">
                <th className="p-4">Transaction Identity ID</th>
                <th className="p-4">Farmer Node</th>
                <th className="p-4">Asset Commodity</th>
                <th className="p-4">Quantity Scale</th>
                <th className="p-4">Gross Ledger Settlement</th>
                <th className="p-4 text-center">Direction Orientation</th>
                <th className="p-4">Runtime State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {metrics?.recentTransactions?.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-slate-400 italic bg-white">No market movements recorded on database pipelines yet.</td>
                </tr>
              ) : (
                metrics?.recentTransactions?.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 font-mono text-xs text-slate-500">TXN-000{tx.id}</td>
                    <td className="p-4 font-medium text-slate-900">{tx.farmerName}</td>
                    <td className="p-4">{tx.productName}</td>
                    <td className="p-4 font-mono">{tx.quantity} {tx.unit}</td>
                    <td className="p-4 font-semibold font-mono">₹{tx.totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                    <td className="p-4 text-center">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold tracking-wide ${
                        tx.type === 'BUY' ? 'bg-blue-100 text-blue-800 border border-blue-200' : 'bg-orange-100 text-orange-800 border border-orange-200'
                      }`}>
                        {tx.type}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${tx.status === 'COMPLETED' ? 'text-emerald-600' : 'text-rose-500 font-bold'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${tx.status === 'COMPLETED' ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}