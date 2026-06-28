import React, { useState } from "react";
import { Plus, Download, Search, AlertTriangle } from "lucide-react";

const initialProducts = [
  { sku: "PRD-0001", name: "Wheat - Premium", category: "Wheat", unit: "Quintal", price: 3129, stock: 196, reorder: 100 },
  { sku: "PRD-0002", name: "Wheat - Standard", category: "Wheat", unit: "Quintal", price: 1865, stock: 672, reorder: 100 },
  { sku: "PRD-0003", name: "Wheat - Economy", category: "Wheat", unit: "Quintal", price: 2216, stock: 696, reorder: 100 },
  { sku: "PRD-0004", name: "Rice - Premium", category: "Rice", unit: "Quintal", price: 3388, stock: 610, reorder: 100 },
  { sku: "PRD-0005", name: "Rice - Standard", category: "Rice", unit: "Quintal", price: 3560, stock: 382, reorder: 100 },
  { sku: "PRD-0006", name: "Rice - Economy", category: "Rice", unit: "Quintal", price: 3438, stock: 520, reorder: 100 },
  { sku: "PRD-0007", name: "Cotton - Premium", category: "Cotton", unit: "Quintal", price: 2617, stock: 270, reorder: 100 },
  { sku: "PRD-0008", name: "Cotton - Standard", category: "Cotton", unit: "Quintal", price: 3373, stock: 525, reorder: 100 },
  { sku: "PRD-0009", name: "Cotton - Economy", category: "Cotton", unit: "Quintal", price: 3894, stock: 655, reorder: 100 },
  { sku: "PRD-0010", name: "Sugarcane - Premium", category: "Sugarcane", unit: "Quintal", price: 3949, stock: 702, reorder: 100 },
];

export default function Products() {
  const [products] = useState(initialProducts);
  const [query, setQuery] = useState("");

  const filtered = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">Product Management</h1>
          <p className="text-xs text-slate-500 mt-0.5">{products.length} products across 8 categories</p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-[8px] text-xs transition-colors cursor-pointer">
            <Download className="h-3.5 w-3.5 text-slate-400" /> Export CSV
          </button>
          <button className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#10B981] hover:bg-emerald-600 text-white font-semibold rounded-[8px] text-xs transition-all cursor-pointer shadow-xs">
            <Plus className="h-3.5 w-3.5" /> Add Product
          </button>
        </div>
      </div>

      <div className="relative max-w-md bg-white rounded-[8px] shadow-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-3.5 w-3.5 pointer-events-none" />
        <input 
          type="text" 
          placeholder="Filter products catalog by code or label..."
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
                <th className="p-3.5 pl-6">SKU Code</th>
                <th className="p-3.5">Product Variant Name</th>
                <th className="p-3.5">Category Group</th>
                <th className="p-3.5">Scale Unit</th>
                <th className="p-3.5 text-right">Base Price</th>
                <th className="p-3.5 text-right">Warehouse Stock</th>
                <th className="p-3.5 text-right pr-6">Reorder Bound</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-600">
              {filtered.map((product) => (
                <tr key={product.sku} className="hover:bg-slate-50/60 transition-colors">
                  <td className="p-3.5 pl-6 font-mono font-semibold text-slate-400 text-[11px]">{product.sku}</td>
                  <td className="p-3.5 font-bold text-slate-900">{product.name}</td>
                  <td className="p-3.5 text-slate-500">{product.category}</td>
                  <td className="p-3.5 text-slate-400 text-[11px]">{product.unit}</td>
                  <td className="p-3.5 text-right font-bold text-slate-900 font-mono">₹{product.price.toLocaleString("en-IN")}</td>
                  <td className="p-3.5 text-right">
                    <span className="font-bold font-mono px-2 py-0.5 bg-slate-100 border border-slate-200/60 text-slate-700 rounded-[4px]">
                      {product.stock}
                    </span>
                  </td>
                  <td className="p-3.5 text-right pr-6 font-mono text-slate-400">{product.reorder}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}