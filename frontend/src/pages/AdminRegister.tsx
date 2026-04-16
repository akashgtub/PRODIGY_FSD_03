import React, { useState } from 'react';
import { apiService } from '../services/api';

interface AdminRegisterProps {
  onRegister: (name: string, role: 'admin') => void;
  onSwitchToLogin: () => void;
  onBackToStore?: () => void;
}

const AdminRegister: React.FC<AdminRegisterProps> = ({ onRegister, onSwitchToLogin, onBackToStore }) => {
  const [name, setName] = useState('');
  const [adminId, setAdminId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      setLoading(true);
      const res = await apiService.register({ name, admin_id: adminId, email, password });
      
      if (res.role !== 'admin') {
        setError('Registration Rejected: Valid Admin Staff ID required for Admin registration.');
        return;
      }
      
      onRegister(res.user, 'admin');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Admin registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative font-sans overflow-hidden py-12 bg-[#0f172a] text-white">
      {/* Heavy Admin Background */}
      <div className="absolute inset-0 z-[-1]">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-[#0f172a] to-slate-900"></div>
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600 opacity-10 blur-[150px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600 opacity-10 blur-[150px]"></div>
      </div>

      <div className="absolute top-6 right-6 flex gap-4 z-50">
        <button onClick={onSwitchToLogin} className="text-xs font-bold text-gray-400 hover:text-white border border-gray-700/50 rounded-full px-5 py-2.5 transition-all bg-gray-900/50 backdrop-blur-md">
          BACK TO LOGIN
        </button>
        {onBackToStore && (
          <button onClick={onBackToStore} className="text-xs font-bold text-gray-400 hover:text-white border border-gray-700/50 rounded-full px-5 py-2.5 transition-all bg-gray-900/50 backdrop-blur-md">
            EXIT TO SHOP
          </button>
        )}
      </div>

      <div className="max-w-xl w-full space-y-8 p-4">
        <div className="text-center">
          <div className="inline-block px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mb-4">
            Security Control Console
          </div>
          <h1 className="text-5xl font-black tracking-tighter text-white drop-shadow-2xl mb-2">
            STAFF <span className="text-blue-500 italic">ENROLLMENT</span>
          </h1>
          <p className="text-slate-500 font-medium">Create New Administrator Account</p>
        </div>

        <div className="bg-slate-900/80 backdrop-blur-3xl p-10 rounded-[2.5rem] shadow-[0_30px_100px_rgba(0,0,0,0.5)] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-blue-600 to-indigo-600"></div>
          
          <h2 className="text-2xl font-bold text-white mb-8">Staff Credentials</h2>
          
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-5 py-4 rounded-2xl text-xs mb-8 flex items-center gap-3">
              <span className="text-xl">⚠️</span> {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="relative group/field">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 ml-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="Staff Name"
                  className="w-full px-6 py-4 bg-slate-950 border border-slate-800 rounded-2xl text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-black transition-all duration-300"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="relative group/field">
                <label className="block text-[10px] font-black text-blue-500 uppercase tracking-widest mb-2 ml-1">Staff Access Code</label>
                <input
                  type="password"
                  required
                  placeholder="e.g. admin_xyz"
                  className="w-full px-6 py-4 bg-slate-950 border border-slate-800 rounded-2xl text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-black transition-all duration-300"
                  value={adminId}
                  onChange={(e) => setAdminId(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 ml-1">Internal Email</label>
              <input
                type="email"
                required
                placeholder="staff@ecommerce.com"
                className="w-full px-6 py-4 bg-slate-950 border border-slate-800 rounded-2xl text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-black transition-all duration-300"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="relative group/field">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 ml-1">Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full px-6 py-4 bg-slate-950 border border-slate-800 rounded-2xl text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-black transition-all duration-300"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="relative group/field">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 ml-1">Confirm</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full px-6 py-4 bg-slate-950 border border-slate-800 rounded-2xl text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-black transition-all duration-300"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black text-sm transition-all shadow-[0_15px_35px_-5px_rgba(37,99,235,0.4)]"
            >
              {loading ? 'Processing...' : 'CREATE STAFF ACCOUNT'}
            </button>
          </form>

          <footer className="mt-8 pt-6 border-t border-slate-800 text-center">
             <button onClick={onSwitchToLogin} className="text-xs font-bold text-slate-500 hover:text-blue-400 transition-colors">
               BACK TO ADMIN LOGIN
             </button>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default AdminRegister;
