import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios.js';
import { AppContext } from '../App.jsx';

export default function Farmers() {
  const [farmers, setFarmers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { showToast } = useContext(AppContext);

  const fetchFarmersRegistry = async () => {
    setLoading(true);
    try {
      const response = await API.get(`/farmers?page=${page}&limit=10&search=${search}`);
      if (response.data?.success) {
        setFarmers(response.data.data);
        setTotalPages(response.data.pagination.totalPages);
      }
    } catch (error) {
      showToast('Could not load farmers registry from server tracking nodes.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchFarmersRegistry();
    }, 400); // Debounce lookup iterations to shield backend thread pool
    return () => clearTimeout(delayDebounce);
  }, [search, page]);

  const handleDeleteFarmer = async (id) => {
    if (!window.confirm('Are you absolutely sure you want to permanently delete this profile? All dependent transactions will collapse.')) return;
    try {
      const response = await API.delete(`/farmers/${id}`);
      if (response.data?.success) {
        showToast('Farmer profile and all linked transaction references permanently wiped.');
        fetchFarmersRegistry();
      }
    } catch (error) {
      showToast(error.response?.data?.message || 'Access Denied: Only Admin profiles can clear records.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <input
          type="text"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          placeholder="Search by name, phone, village, district or state..."
          className="w-full sm:max-w-md px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-sm shadow-xs"
        />
        <Link
          to="/farmers/add"
          className="w-full sm:w-auto px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm rounded-lg text-center shadow-xs transition-colors whitespace-nowrap cursor-pointer"
        >
          Add New Farmer Node
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <th className="p-4">Name</th>
                <th className="p-4">Contact Phone</th>
                <th className="p-4">Village Node</th>
                <th className="p-4">District Context</th>
                <th className="p-4">State Geographic</th>
                <th className="p-4 text-center">System Configurations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {loading ? (
                <tr>
                  <td colSpan="6" className="p-12 text-center bg-white"><div className="w-8 h-8 spinner-ring mx-auto"></div></td>
                </tr>
              ) : farmers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-slate-400 italic bg-white">No active farmer registry files isolated mapping current criteria.</td>
                </tr>
              ) : (
                farmers.map((f) => (
                  <tr key={f.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 font-semibold text-slate-900">{f.name}</td>
                    <td className="p-4 font-mono">{f.phone}</td>
                    <td className="p-4">{f.village}</td>
                    <td className="p-4">{f.district}</td>
                    <td className="p-4">{f.state}</td>
                    <td className="p-4 text-center space-x-2">
                      <Link
                        to={`/farmers/edit/${f.id}`}
                        className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-md transition-colors"
                      >
                        Modify Profile
                      </Link>
                      <button
                        onClick={() => handleDeleteFarmer(f.id)}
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

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
            <button
              disabled={page === 1}
              onClick={() => setPage(p => Math.max(p - 1, 1))}
              className="px-4 py-2 text-xs font-medium bg-white border border-slate-300 rounded-md text-slate-600 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              Previous Set
            </button>
            <div className="text-xs font-semibold text-slate-500">
              Set {page} of {totalPages} Blocks
            </div>
            <button
              disabled={page === totalPages}
              onClick={() => setPage(p => Math.min(p + 1, totalPages))}
              className="px-4 py-2 text-xs font-medium bg-white border border-slate-300 rounded-md text-slate-600 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              Next Set
            </button>
          </div>
        )}
      </div>
    </div>
  );
}