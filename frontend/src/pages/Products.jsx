import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios.js';
import { AppContext } from '../App.jsx';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useContext(AppContext);

  const fetchCommodityRegistry = async () => {
    try {
      const response = await API.get('/products');
      if (response.data?.success) {
        setProducts(response.data.data);
      }
    } catch (error) {
      showToast('Inventory extraction runtime pipeline choked.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCommodityRegistry();
  }, []);

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Wipe this commodity matrix asset completely?')) return;
    try {
      const response = await API.delete(`/products/${id}`);
      if (response.data?.success) {
        showToast('Asset row removed completely from ledger tracking nodes.');
        fetchCommodityRegistry();
      }
    } catch (error) {
      showToast(error.response?.data?.message || 'Deletion failed due to cross references.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Link
          to="/products/add"
          className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm rounded-lg shadow-xs transition-colors cursor-pointer"
        >
          Add New Commodity Matrix
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <th className="p-4">Commodity Label Name</th>
                <th className="p-4">Category Group</th>
                <th className="p-4">Live Warehouse Stock</th>
                <th className="p-4">Scale Units</th>
                <th className="p-4">Base Floor Cost</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {loading ? (
                <tr>
                  <td colSpan="6" className="p-12 text-center bg-white"><div className="w-8 h-8 spinner-ring mx-auto"></div></td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-slate-400 italic bg-white">No items established in product lines.</td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 font-bold text-slate-900">{p.name}</td>
                    <td className="p-4"><span className="px-2.5 py-1 bg-slate-100 border border-slate-200 text-slate-600 text-xs font-semibold rounded-md">{p.category}</span></td>
                    <td className="p-4 font-mono font-bold text-indigo-600">{p.stock.toLocaleString()}</td>
                    <td className="p-4 font-mono text-xs">{p.unit}</td>
                    <td className="p-4 font-mono font-semibold">₹{p.basePrice.toFixed(2)}</td>
                    <td className="p-4 text-center space-x-2">
                      <Link
                        to={`/products/edit/${p.id}`}
                        className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-md transition-colors"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDeleteProduct(p.id)}
                        className="px-3 py-1.5 text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-md transition-colors cursor-pointer"
                      >
                        Wipe
                      </button>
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