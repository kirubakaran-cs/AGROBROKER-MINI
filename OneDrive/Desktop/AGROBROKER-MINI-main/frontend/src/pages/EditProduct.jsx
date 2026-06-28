import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../api/axios.js';
import { AppContext } from '../App.jsx';

export default function EditProduct() {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    stock: '0',
    unit: 'KG',
    basePrice: '0'
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useContext(AppContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProductConfiguration = async () => {
      try {
        const response = await API.get(`/products/${id}`);
        if (response.data?.success) {
          const { name, category, stock, unit, basePrice } = response.data.data;
          setFormData({ name, category, stock: String(stock), unit, basePrice: String(basePrice) });
        }
      } catch (error) {
        showToast('Error pulling down product lines specifications.', 'error');
        navigate('/products');
      } finally {
        setLoading(false);
      }
    };
    fetchProductConfiguration();
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await API.put(`/products/${id}`, {
        ...formData,
        stock: parseFloat(formData.stock),
        basePrice: parseFloat(formData.basePrice)
      });
      if (response.data?.success) {
        showToast('Commodity definition altered and synchronized.');
        navigate('/products');
      }
    } catch (error) {
      showToast(error.response?.data?.message || 'Error executing modification matrix.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="h-64 flex items-center justify-center">
        <div className="w-10 h-10 spinner-ring"></div>
      </div>
    );
  }

  return (
    <div className="max-w-xl bg-white rounded-xl border border-slate-200 p-8 shadow-xs">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">Commodity System Name</label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleInputChange}
            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm bg-slate-50"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">Category Classification</label>
          <input
            type="text"
            name="category"
            required
            value={formData.category}
            onChange={handleInputChange}
            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm bg-slate-50"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">Current Stock</label>
            <input
              type="number"
              name="stock"
              required
              min="0"
              step="any"
              value={formData.stock}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm bg-slate-50 font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">Scaling Unit</label>
            <select
              name="unit"
              value={formData.unit}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm bg-slate-50"
            >
              <option value="KG">Kilogram (KG)</option>
              <option value="QUINTAL">Quintal (100 KG)</option>
              <option value="TONNE">Metric Tonne</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">Base Floor Price (₹)</label>
            <input
              type="number"
              name="basePrice"
              required
              min="0"
              step="any"
              value={formData.basePrice}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm bg-slate-50 font-mono"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-slate-100 pt-6 mt-4">
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="px-5 py-2.5 border border-slate-300 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2 cursor-pointer"
          >
            {submitting ? <div className="w-4 h-4 spinner-ring !border-t-white"></div> : 'Update Settings'}
          </button>
        </div>
      </form>
    </div>
  );
}