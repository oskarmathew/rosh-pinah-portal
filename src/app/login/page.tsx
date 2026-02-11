'use client';

import React, { useState } from 'react';
import { supabase } from '@/app/supabase';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      alert("Access Denied: " + error.message);
    } else {
      router.push('/admin'); // Sends them to the dashboard after login
    }
  };

  return (
    <div className="min-h-screen bg-[#002855] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-10">
        <div className="text-center mb-10">
          <div className="w-16 h-1 w-16 bg-orange-500 mx-auto mb-4"></div>
          <h1 className="text-3xl font-bold text-[#002855]">MineConnect Login</h1>
          <p className="text-slate-500 mt-2">Authorized Personnel Only</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Work Email</label>
            <input 
              type="email" 
              placeholder="name@roshpinah.com.na"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-2 border-slate-100 p-3 rounded-lg focus:border-orange-500 outline-none text-slate-900"
              required 
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-2 border-slate-100 p-3 rounded-lg focus:border-orange-500 outline-none text-slate-900"
              required 
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-orange-500 text-white font-bold py-4 rounded-lg hover:bg-orange-600 transition shadow-lg"
          >
            ENTER PORTAL
          </button>
        </form>
      </div>
    </div>
  );
}