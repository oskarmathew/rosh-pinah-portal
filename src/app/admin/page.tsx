'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/app/supabase';

export default function AdminDashboard() {
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        window.location.href = '/login'; // Redirect if not logged in
      } else {
        fetchReports();
      }
    };
    checkUser();
  }, []);

  async function fetchReports() {
    const { data, error } = await supabase
      .from('safety_reports')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) console.error('Error fetching:', error);
    else setReports(data || []);
    setLoading(false);
  }
  async function updateStatus(id: string, newStatus: string) {
    const { error } = await supabase
      .from('safety_reports')
      .update({ status: newStatus })
      .eq('id', id);
  
    if (error) {
      alert("Update failed: " + error.message);
    } else {
      // Refresh the list locally so the colors change immediately
      fetchReports();
    }
  }
  return (
    <div className="min-h-screen bg-slate-100 p-8 font-sans text-slate-900">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#002855]">Safety Officer Dashboard</h1>
            <p className="text-slate-500">Real-time incident monitoring: Rosh Pinah Zinc</p>
          </div>
          <button 
            onClick={fetchReports}
            className="bg-orange-500 text-white px-4 py-2 rounded font-bold hover:bg-orange-600 transition"
          >
            REFRESH DATA
          </button>
        </div>

        {loading ? (
          <p>Loading reports...</p>
        ) : (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#002855] text-white">
                <tr>
                  <th className="p-4">Date</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Description</th>
                </tr>
              </thead>
              <tbody>
  {reports.map((report) => (
    <tr key={report.id} className="border-b hover:bg-slate-50 transition">
      <td className="p-4 text-sm text-slate-500">
        {new Date(report.created_at).toLocaleDateString()}
      </td>
      <td className="p-4 font-bold text-orange-600">{report.category}</td>
      <td className="p-4 font-medium">{report.location}</td>
      <td className="p-4">
        {/* Status Dropdown */}
        <select 
          value={report.status || 'Pending'}
          onChange={(e) => updateStatus(report.id, e.target.value)}
          className={`p-2 rounded-lg font-bold text-sm border-2 ${
            report.status === 'Resolved' ? 'bg-green-100 text-green-700 border-green-200' :
            report.status === 'Investigating' ? 'bg-yellow-100 text-yellow-700 border-yellow-200' :
            'bg-red-100 text-red-700 border-red-200'
          }`}
        >
          <option value="Pending">🔴 Pending</option>
          <option value="Investigating">🟡 Investigating</option>
          <option value="Resolved">🟢 Resolved</option>
        </select>
      </td>
    </tr>
  ))}
</tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}