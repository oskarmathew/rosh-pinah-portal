'use client';
import React from 'react';

export default function SafetyHub() {
  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans">
      {/* Header */}
      <div className="max-w-xl mx-auto mb-6 text-center">
        <h1 className="text-3xl font-bold text-[#002855]">Rosh Pinah Safety Hub</h1>
        <p className="text-slate-500 text-sm mt-2">Report hazards immediately to keep your team safe.</p>
      </div>

      {/* The Form Card */}
      <div className="max-w-xl mx-auto bg-white rounded-xl shadow-xl overflow-hidden border-t-4 border-orange-500">
        <form className="p-8 space-y-6">
          
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Hazard Category</label>
            <select className="w-full border p-3 rounded-lg bg-slate-50 focus:ring-2 focus:ring-orange-500 outline-none">
              <option>Select a category...</option>
              <option>Equipment Failure</option>
              <option>Rockfall / Structural</option>
              <option>Chemical Leak</option>
              <option>Vehicle Incident</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Location</label>
            <input type="text" placeholder="e.g. Level 3 West, Drive 4" 
                   className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
            <textarea rows={3} placeholder="Describe what you saw..." 
                      className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"></textarea>
          </div>

          <button type="button" onClick={() => alert('Report Submitted!')} 
                  className="w-full bg-[#002855] text-white font-bold py-4 rounded-lg hover:bg-blue-900 transition shadow-md">
            SUBMIT REPORT
          </button>

        </form>
      </div>
    </div>
  );
}