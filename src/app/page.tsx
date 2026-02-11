'use client';

import React, { useState } from 'react';
import { supabase } from '@/app/supabase'; // We'll create this file next!

export default function SafetyHub() {
  const [category, setCategory] = useState('Equipment Failure');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    
    // This sends the data to your Supabase table!
    const { error } = await supabase
      .from('safety_reports')
      .insert([{ category, location, description }]);

    setLoading(false);

    if (error) {
      alert('Error saving report: ' + error.message);
    } else {
      alert('✅ Report successfully saved to the Rosh Pinah Database!');
      setLocation('');
      setDescription('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans">
      <div className="max-w-xl mx-auto mb-6 text-center">
        <h1 className="text-3xl font-bold text-[#002855]">Rosh Pinah Safety Hub</h1>
        <p className="text-slate-500 text-sm mt-2">MineConnect Digital Portal</p>
      </div>

      <div className="max-w-xl mx-auto bg-white rounded-xl shadow-xl overflow-hidden border-t-4 border-orange-500">
        <div className="p-8 space-y-6">
          
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Hazard Category</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border p-3 rounded-lg bg-slate-50 outline-none"
            >
              <option>Equipment Failure</option>
              <option>Rockfall / Structural</option>
              <option>Chemical Leak</option>
              <option>Vehicle Incident</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Location</label>
            <input 
              type="text" 
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Level 3 West" 
              className="w-full border p-3 rounded-lg outline-none" 
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
            <textarea 
              rows={3} 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the hazard..." 
              className="w-full border p-3 rounded-lg outline-none"
            ></textarea>
          </div>

          <button 
            onClick={handleSubmit}
            disabled={loading}
            className={`w-full text-white font-bold py-4 rounded-lg shadow-md transition ${loading ? 'bg-slate-400' : 'bg-[#002855] hover:bg-blue-900'}`}
          >
            {loading ? 'SENDING...' : 'SUBMIT TO DATABASE'}
          </button>

        </div>
      </div>
    </div>
  );
}