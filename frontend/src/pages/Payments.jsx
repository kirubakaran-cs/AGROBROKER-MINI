import React, { useState, useEffect, useContext } from 'react';
import API from '../api/axios.js';
import { AppContext } from '../App.jsx';

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [farmers, setFarmers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [selectedFarmerId, setSelectedFarmerId] = useState('');
  const [balanceMetrics, setBalanceMetrics] = useState(null);
  const [fetchingBalance, setFetchingBalance] = useState(false);
  const { showToast } = useContext(AppContext);

  const [formData, setFormData] = useState({
    farmerId: '',
    amount: '',
    type: 'OUTBOUND',
    method: 'CASH',
    referenceNo: '',
    remarks: ''
  });

  const fetchPaymentWorkspaceData = async () => {
    try {
      const [paymentsRes, farmersRes] = await Promise.all([
        API.get('/payments'),
        API.get('/farmers?limit=100')
      ]);
      setPayments(paymentsRes.data.data);
      setFarmers(farmersRes.data.data);
    } catch (error) {
      showToast('Error parsing financial ledger parameters.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPaymentWorkspaceData();
  }, []);

  // Track and update farmer ledger balance profile metrics in real time
  useEffect(() => {
    if (!selectedFarmerId) {
      setBalanceMetrics(null);
      return;
    }
    const fetchBalanceSheet = async () => {
      setFetchingBalance(true);
      try {
        const response = await API.get(`/payments/balances/${selectedFarmerId}`);
        if (response.data?.success) {
          setBalanceMetrics(response.data.data.metrics);
        }
      } catch (error) {
        showToast('Balance compilation system runtime execution failure.', 'error');
      } finally {
        setFetchingBalance(false);
      }
    };
    fetchBalanceSheet();
  }, [selectedFarmerId]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'farmerId') {
      setSelectedFarmerId(value);
    }
  };

  const handleCreatePaymentVoucher = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await API.post('/payments', {
        farmerId: parseInt(formData.farmerId, 10),
        amount: parseFloat(formData.amount),
        type: formData.type,
        method: formData.method,
        referenceNo: formData.referenceNo || null,
        remarks: formData.remarks || null
      });
      if (response.data?.success) {
        showToast('Financial settlement voucher successfully executed and ledger committed.');
        setFormData({ farmerId: '', amount: '', type: 'OUTBOUND', method: 'CASH', referenceNo: '', remarks: '' });
        setSelectedFarmerId('');
        setBalanceMetrics(null);
        fetchPaymentWorkspaceData();
      }
    } catch (error) {
      showToast(error.response?.data?.message || 'Voucher registration failed validation checks.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">
      {/* Financial Settlement Entry Interface Block */}
      <div className="xl:col-span-1 space-y-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
          <h3 className="text-sm font-bold tracking-wide uppercase text-slate-800 mb-4 border-b border-slate-100 pb-2">Cash Flow Settlement Desk</h3>
          <form onSubmit={handleCreatePaymentVoucher} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">Direction Strategy</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFormData(p => ({ ...p, type: 'OUTBOUND' }))}
                  className={`py-2 text-xs font-bold rounded-lg border text-center transition-colors cursor-pointer ${formData.type === 'OUTBOUND' ? 'bg-rose-600 border-rose-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-700'}`}
                >
                  OUTBOUND (Pay Farmer)
                </button>
                <button
                  type="button"
                  onClick={() => setFormData(p => ({ ...p, type: 'INBOUND' }))}
                  className={`py-2 text-xs font-bold rounded-lg border text-center transition-colors cursor-pointer ${formData.type === 'INBOUND' ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-700'}`}
                >
                  INBOUND (Collect Cash)
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">Farmer Account Node</label>
              <select name="farmerId" required value={formData.farmerId} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50">
                <option value="">-- Choose Account --</option>
                {farmers.map(f => <option key={f.id} value={f.id}>{f.name} ({f.phone})</option>)}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">Settlement Amount (₹)</label>
                <input type="number" step="any" min="0.01" name="amount" required value={formData.amount} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50 font-mono" placeholder="0.00" />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">Transaction Instrument</label>
                <select name="method" value={formData.method} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50">
                  <option value="CASH">Physical Cash</option>
                  <option value="BANK_TRANSFER">Bank Wire Transfer</option>
                  <option value="UPI">Instant UPI Net</option>
                  <option value="CHECK">Bank Check Voucher</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">Instrument Reference Trace No (Optional)</label>
              <input type="text" name="referenceNo" value={formData.referenceNo} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50 font-mono" placeholder="Ex: TXN8712391" />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">Internal Audit Remarks</label>
              <input type="text" name="remarks" value={formData.remarks} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50" placeholder="Ex: Advance payment batch B" />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className={`w-full py-2.5 rounded-lg text-white font-bold text-sm transition-colors shadow-xs mt-2 cursor-pointer flex justify-center items-center gap-2 ${formData.type === 'OUTBOUND' ? 'bg-rose-600 hover:bg-rose-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}
            >
              {submitting ? <div className="w-4 h-4 spinner-ring !border-t-white"></div> : 'Publish Payment Voucher'}
            </button>
          </form>
        </div>

        {/* Real-time Ledger Balance Intel Feed Card */}
        {selectedFarmerId && (
          <div className="bg-slate-900 text-white rounded-xl p-5 border border-slate-800 shadow-lg space-y-4">
            <h4 className="text-xs font-bold uppercase text-emerald-400 tracking-wider">Live Ledger Context Intelligence</h4>
            {fetchingBalance ? (
              <div className="h-20 flex items-center justify-center"><div className="w-5 h-5 spinner-ring !border-t-emerald-400"></div></div>
            ) : balanceMetrics ? (
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between border-b border-slate-800 pb-1.5"><span className="text-slate-400">Total Goods Procured:</span><span className="font-mono font-semibold">₹{balanceMetrics.totalPurchasedFromFarmer.toLocaleString()}</span></div>
                <div className="flex justify-between border-b border-slate-800 pb-1.5"><span className="text-slate-400">Total Funds Settled:</span><span className="font-mono font-semibold">₹{balanceMetrics.totalPaidToFarmer.toLocaleString()}</span></div>
                <div className="flex justify-between pt-1 font-bold text-base"><span className="text-emerald-400">Net Outstanding:</span><span className={`font-mono ${balanceMetrics.netOutstandingBalance >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>₹{balanceMetrics.netOutstandingBalance.toLocaleString()}</span></div>
                <div className="text-3xs text-slate-500 italic font-medium leading-normal pt-1">Positive balance tracks amount due to farmer for raw procurement stock values.</div>
              </div>
            ) : null}
          </div>
        )}
      </div>

      {/* Main Ledger Streams Streamflow Grid Layout */}
      <div className="xl:col-span-2 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
        <div className="px-6 py-4 bg-slate-50/70 border-b border-slate-200">
          <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wide">Historical Financial Cash Books Ledger</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-100 text-slate-600 font-semibold border-b border-slate-200">
                <th className="p-3">Voucher Reference</th>
                <th className="p-3">Farmer Node Account</th>
                <th className="p-3">Liquidity Instrument</th>
                <th className="p-3">Trace Identity Check ID</th>
                <th className="p-3">Voucher Gross Capital</th>
                <th className="p-3 text-center">Cash-Flow</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {loading ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center"><div className="w-6 h-6 spinner-ring mx-auto"></div></td>
                </tr>
              ) : payments.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-6 text-center text-slate-400 italic">No balance shifts logged to ledger streams.</td>
                </tr>
              ) : (
                payments.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/40 transition-colors">
                    <td className="p-3 font-mono text-xs text-slate-400">VCH-000{p.id}</td>
                    <td className="p-3 font-bold text-slate-900">{p.farmer?.name}</td>
                    <td className="p-3 text-xs font-semibold text-slate-600">{p.method}</td>
                    <td className="p-3 font-mono text-xs text-slate-500">{p.referenceNo || '—'}</td>
                    <td className="p-3 font-mono font-bold">₹{p.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                    <td className="p-3 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold tracking-wide ${
                        p.type === 'INBOUND' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}>{p.type}</span>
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