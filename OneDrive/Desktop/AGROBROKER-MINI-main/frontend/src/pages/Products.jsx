import React from 'react';
import { Package, AlertCircle, TrendingUp, CheckCircle } from 'lucide-react';

const mockInventory = [
  { id: 'INV-401', name: 'Premium Durum Wheat', grade: 'Grade A', stock: '4,200 kg', status: 'In Stock', location: 'Silo Alpha' },
  { id: 'INV-402', name: 'Organic Yellow Maize', grade: 'Grade B', stock: '850 kg', status: 'Low Stock', location: 'Silo Beta' },
  { id: 'INV-403', name: 'Raw Refined Sugarcane', grade: 'Premium', stock: '12,400 kg', status: 'In Stock', location: 'Warehouse 2' },
  { id: 'INV-404', name: 'Basmati Rice (Long Grain)', grade: 'Grade A+', stock: '0 kg', status: 'Out of Stock', location: 'Silo Alpha' },
];

export default function CommodityInventory() {
  return (
    <div className="p-8 max-w-7xl w-full mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Commodity Inventory</h3>
          <p className="text-sm text-slate-500 mt-0.5">Real-time agricultural stock levels and allocations</p>
        </div>
      </div>

      {/* Grid Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 rounded-lg bg-emerald-50 text-emerald-600"><Package size={22} /></div>
          <div>
            <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Total Volume</p>
            <p className="text-xl font-bold text-slate-900">17,450 kg</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 rounded-lg bg-amber-50 text-amber-600"><AlertCircle size={22} /></div>
          <div>
            <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Low Stock SKUs</p>
            <p className="text-xl font-bold text-slate-900">1 Item</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 rounded-lg bg-blue-50 text-blue-600"><TrendingUp size={22} /></div>
          <div>
            <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Storage Utilized</p>
            <p className="text-xl font-bold text-slate-900">64.2%</p>
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="py-3 px-4">SKU / ID</th>
              <th className="py-3 px-4">Commodity Name</th>
              <th className="py-3 px-4">Quality Grade</th>
              <th className="py-3 px-4">Current Stock</th>
              <th className="py-3 px-4">Facility Location</th>
              <th className="py-3 px-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {mockInventory.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="py-4 px-4 font-mono text-xs font-semibold text-slate-400">{item.id}</td>
                <td className="py-4 px-4 font-semibold text-slate-900">{item.name}</td>
                <td className="py-4 px-4"><span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs font-medium">{item.grade}</span></td>
                <td className="py-4 px-4 font-medium text-slate-800">{item.stock}</td>
                <td className="py-4 px-4 text-slate-500">{item.location}</td>
                <td className="py-4 px-4 text-center">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                    item.status === 'In Stock' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                    item.status === 'Low Stock' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                    'bg-rose-50 text-rose-700 border border-rose-200'
                  }`}>
                    {item.status}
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