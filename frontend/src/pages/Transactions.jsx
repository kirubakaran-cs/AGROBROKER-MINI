import React, { useState, useEffect, useContext } from 'react';
import API from '../api/axios.js';
import { AppContext } from '../App.jsx';

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [farmers, setFarmers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useContext(AppContext);

  const [formData, setFormData] = useState({
    farmerId: '',
    productId: '',
    quantity: '',
    ratePerUnit: '',
    brokerageRate: '2.0',
    type: 'BUY'
  });

  const fetchOperationalData = async () => {
    try {
      const [txRes, farmerRes, productRes] = await Promise.all([
        API.get('/transactions'),
        API.get('/farmers?limit=100'),
        API.get('/products')
      ]);
      setTransactions(txRes.data.data);
      setFarmers(farmerRes.data.data);
      setProducts(productRes.data.data);
    } catch (error) {
      showToast('Error syncing context information from core services.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOperationalData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCreateTransaction = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await API.post('/transactions', {
        farmerId: parseInt(formData.farmerId, 10),
        productId: parseInt(formData.productId, 10),
        quantity: parseFloat(formData.quantity),
        ratePerUnit: parseFloat(formData.ratePerUnit),
        brokerageRate: parseFloat(formData.brokerageRate),
        type: formData.type
      });
      if (response.data?.success) {
        showToast('Deal executed on trading floor. Inventory stocks reconciled.');
        setFormData({ farmerId: '', productId: '', quantity: '', ratePerUnit: '', brokerageRate: '2.0', type: 'BUY' });
        fetchOperationalData();
      }
    } catch (error) {
      showToast(error.response?.data?.message || 'Transaction rejected by backend validation engine.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancelTransaction = async (id) => {
    if (!window.confirm('Revoke this trade transaction? Stock levels will reverse instantly.')) return;
    try {
      const response = await API.put(`/transactions/${id}/cancel`);
      if (response.data?.success) {
        showToast('Transaction fully revoked. Inventory metrics restored.');
        fetchOperationalData();
      }
    } catch (error) {
      showToast(error.response?.data?.message || 'Error occurred during cancellation phase.', 'error');
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">
      {/* Dynamic Order Entry Desk */}
      <div className="xl:col-span-1 bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
        <h3 className="text-sm font-bold tracking-wide uppercase text-slate-800 mb-4 border-b border-slate-100 pb-2">Order Execution Desk</h3>
        <form onSubmit={handleCreateTransaction} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">Deal Type</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFormData(p => ({ ...p, type: 'BUY' }))}
                className={`py-2 text-xs font-bold rounded-lg border text-center transition-colors cursor-pointer ${formData.type === 'BUY' ? 'bg-blue-600 border-blue-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-700'}`}
              >
                BUY (From Farmer)
              </button>
              <button
                type="button"
                onClick={() => setFormData(p => ({ ...p, type: 'SELL' }))}
                className={`py-2 text-xs font-bold rounded-lg border text-center transition-colors cursor-pointer ${formData.type === 'SELL' ? 'bg-orange-600 border-orange-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-700'}`}
              >
                SELL (To Market)
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">Target Farmer</label>
            <select name="farmerId" required value={formData.farmerId} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50">
              <option value="">-- Choose Account --</option>
              {farmers.map(f => <option key={f.id} value={f.id}>{f.name} ({f.village})</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">Commodity Asset</label>
            <select name="productId" required value={formData.productId} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50">
              <option value="">-- Choose Asset --</option>
              {products.map(p => <option key={p.id} value={p.id}>{p.name} [Stock: {p.stock} {p.unit}]</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">Volume Quantity</label>
              <input type="number" step="any" min="0.01" name="quantity" required value={formData.quantity} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50 font-mono" placeholder="0.00" />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">Rate Per Unit (₹)</label>
              <input type="number" step="any" min="0.01" name="ratePerUnit" required value={formData.ratePerUnit} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50 font-mono" placeholder="0.00" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">Brokerage Cut Rate (%)</label>
            <input type="number" step="any" min="0" max="100" name="brokerageRate" required value={formData.brokerageRate} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50 font-mono" />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className={`w-full py-2.5 rounded-lg text-white font-bold text-sm transition-colors shadow-xs mt-2 cursor-pointer flex justify-center items-center gap-2 ${formData.type === 'BUY' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-orange-600 hover:bg-orange-700'}`}
          >
            {submitting ? <div className="w-4 h-4 spinner-ring !border-t-white"></div> : `Execute ${formData.type} Order`}
          </button>
        </form>
      </div>

      {/* Audit Logs Workspace Container */}
      <div className="xl:col-span-2 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
        <div className="px-6 py-4 bg-slate-50/70 border-b border-slate-200">
          <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wide">Historical Trading Audit Logs</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-100 text-slate-600 font-semibold border-b border-slate-200">
                <th className="p-3">Reference ID</th>
                <th className="p-3">Farmer / Asset</th>
                <th className="p-3">Deal Volume</th>
                <th className="p-3">Gross Settlements</th>
                <th className="p-3">Broker Comm.</th>
                <th className="p-3 text-center">Direction</th>
                <th className="p-3">Status Matrix</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {loading ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center"><div className="w-6 h-6 spinner-ring mx-auto"></div></td>
                </tr>
              ) : transactions.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-6 text-center text-slate-400 italic">No business history registered on database tiers yet.</td>
                </tr>
              ) : (
                transactions.map((tx) => (
                  <tr key={tx.id} className={`hover:bg-slate-50/40 transition-colors ${tx.status === 'CANCELLED' ? 'bg-slate-50 opacity-60 line-through' : ''}`}>
                    <td className="p-3 font-mono text-xs text-slate-400">TXN-000{tx.id}</td>
                    <td className="p-3">
                      <div className="font-bold text-slate-900">{tx.farmer?.name}</div>
                      <div className="text-xs text-slate-500 font-medium">{tx.product?.name}</div>
                    </td>
                    <td className="p-3 font-mono text-xs">{tx.quantity} {tx.product?.unit}</td>
                    <td className="p-3 font-mono font-semibold">₹{tx.totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                    <td className="p-3 font-mono text-xs text-teal-700 font-bold">₹{tx.commissionEarned.toLocaleString()}</td>
                    <td className="p-3 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold ${tx.type === 'BUY' ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'bg-orange-50 text-orange-700 border border-orange-200'}`}>{tx.type}</span>
                    </td>
                    <td className="p-3 text-right">
                      {tx.status === 'COMPLETED' ? (
                        <button
                          onClick={() => handleCancelTransaction(tx.id)}
                          className="px-2 py-1 text-2xs font-bold text-rose-600 bg-rose-50 border border-rose-200 rounded hover:bg-rose-100 transition-colors cursor-pointer"
                        >
                          Revoke
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400 italic font-medium">Voided</span>
                      )}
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