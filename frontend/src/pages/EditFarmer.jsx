import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../api/axios.js';
import { AppContext } from '../App.jsx';

export default function EditFarmer() {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    village: '',
    district: '',
    state: ''
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useContext(AppContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFarmerProfile = async () => {
      try {
        const response = await API.get(`/farmers/${id}`);
        if (response.data?.success) {
          const { name, phone, address, village, district, state } = response.data.data;
          setFormData({ name, phone, address, village, district, state });
        }
      } catch (error) {
        showToast('Error pulling down targeted farmer data metrics.', 'error');
        navigate('/farmers');
      } finally {
        setLoading(false);
      }
    };
    fetchFarmerProfile();
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await API.put(`/farmers/${id}`, formData);
      if (response.data?.success) {
        showToast('Farmer telemetry altered and re-indexed smoothly.');
        navigate('/farmers');
      }
    } catch (error) {
      showToast(error.response?.data?.message || 'Modification failed.', 'error');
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
    <div className="max-w-2xl bg-white rounded-xl border border-slate-200 p-8 shadow-xs">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">Farmer Legal Name</label>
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
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">Primary Mobile/Phone</label>
            <input
              type="text"
              name="phone"
              required
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm bg-slate-50"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">Street/Location Address</label>
          <textarea
            name="address"
            required
            rows="2"
            value={formData.address}
            onChange={handleInputChange}
            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm bg-slate-50 resize-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">Village Node</label>
            <input
              type="text"
              name="village"
              required
              value={formData.village}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm bg-slate-50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">District</label>
            <input
              type="text"
              name="district"
              required
              value={formData.district}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm bg-slate-50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">State</label>
            <input
              type="text"
              name="state"
              required
              value={formData.state}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm bg-slate-50"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-slate-100 pt-6">
          <button
            type="button"
            onClick={() => navigate('/farmers')}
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