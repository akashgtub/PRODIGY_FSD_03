import React, { useState } from 'react';
import { apiService } from '../services/api';

interface RegisterProps {
  onRegister: (name: string, role?: 'user' | 'admin') => void;
  onSwitchToLogin: () => void;
  onBackToStore?: () => void;
  adminMode?: boolean;
}

const Register: React.FC<RegisterProps> = ({ onRegister, onSwitchToLogin, onBackToStore, adminMode = false }) => {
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
      const res = await apiService.register({
        name,
        admin_id: adminId,
        email,
        password
      });
      // Verification: if adminMode was selected but backend didn't grant admin role, show error
      const userRole = res.role === 'admin' ? 'admin' : 'user';
      if (adminMode && userRole !== 'admin') {
        setError('Invalid Admin Staff Code. Registration rejected.');
        return;
      }
      onRegister(res.user, userRole);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Registration failed. Backend might be down.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative font-sans overflow-hidden py-12">
      {/* Animated Background */}
      <div className="absolute inset-0 z-[-1]">
        <div className="absolute inset-0 bg-[#eaeded]"></div>
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#f08804] opacity-20 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#232f3e] opacity-20 blur-[120px]"></div>
      </div>

      <div className="absolute top-6 right-6 flex gap-4 z-50">
        <button onClick={onSwitchToLogin} className="text-xs font-bold text-gray-600 hover:text-white hover:bg-[#131921] bg-white/80 backdrop-blur-md border border-gray-200 rounded-full px-5 py-2.5 transition-all shadow-sm">
          {adminMode ? 'BACK TO ADMIN LOGIN' : 'ALREADY HAVE AN ACCOUNT?'}
        </button>
        {onBackToStore && (
          <button onClick={onBackToStore} className="text-xs font-bold text-gray-600 hover:text-white hover:bg-red-500 bg-white/80 backdrop-blur-md border border-gray-200 rounded-full px-5 py-2.5 transition-all shadow-sm">
            BACK TO SHOP
          </button>
        )}
      </div>

      <div className="max-w-xl w-full space-y-8 p-4 fade-in">
        <div className="text-center">
          <h1 className="text-5xl font-black tracking-tighter text-[#131921] drop-shadow-sm mb-2">
            {adminMode ? 'ADMIN' : 'SHOPPER'} <span className="text-[#f08804]">PORTAL</span>
          </h1>
          <p className="text-gray-500 font-medium">
            {adminMode ? 'Staff Registration Console' : 'Start your shopping journey with us'}
          </p>
        </div>

        <div className="bg-white/95 backdrop-blur-3xl p-10 rounded-[2.5rem] shadow-[0_22px_70px_4px_rgba(0,0,0,0.12)] border border-white/60 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-[6px] bg-gradient-to-r from-[#f08804] via-[#febd69] to-[#f08804] bg-[length:200%_auto] animate-gradient-x"></div>
          
          <div className="mb-10">
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">
              {adminMode ? 'Staff Enrollment' : 'Create your account'}
            </h2>
            <p className="text-sm text-gray-500 font-medium mt-1">
              {adminMode ? 'Register as a Store Administrator' : 'Join thousands of shoppers worldwide'}
            </p>
          </div>
          
          {error && (
            <div className="bg-red-50/50 backdrop-blur-sm border border-red-100 text-red-600 px-5 py-4 rounded-2xl text-sm mb-8 flex items-center gap-3 animate-shake">
              <span className="text-xl">⚡</span>
              <span className="font-semibold tracking-tight">{error}</span>
            </div>
          )}

          <form className="space-y-7" onSubmit={handleSubmit}>
            <div className="space-y-5">
              <div className={`grid grid-cols-1 ${adminMode ? 'md:grid-cols-2' : ''} gap-5`}>
                <div className="relative group/field">
                  <label className="block text-[10px] font-black text-[#f08804] uppercase tracking-[0.2em] mb-2 ml-1 opacity-80 group-focus-within/field:opacity-100 transition-opacity">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    className="w-full px-6 py-4 bg-gray-50/50 border border-gray-200/80 rounded-2xl text-gray-900 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#f08804]/20 focus:border-[#f08804] focus:bg-white transition-all duration-300 shadow-sm"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                {adminMode && (
                  <div className="relative group/field">
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 ml-1 flex justify-between">
                      Authorized Admin ID
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. admin_123"
                      className="w-full px-6 py-4 bg-gray-50/50 border border-gray-200/80 rounded-2xl text-gray-900 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-200/50 focus:border-gray-400 focus:bg-white transition-all duration-300 shadow-sm"
                      value={adminId}
                      onChange={(e) => setAdminId(e.target.value)}
                    />
                  </div>
                )}
              </div>

              <div className="relative group/field">
                <label className="block text-[10px] font-black text-[#f08804] uppercase tracking-[0.2em] mb-2 ml-1 opacity-80 group-focus-within/field:opacity-100 transition-opacity">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  className="w-full px-6 py-4 bg-gray-50/50 border border-gray-200/80 rounded-2xl text-gray-900 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#f08804]/20 focus:border-[#f08804] focus:bg-white transition-all duration-300 shadow-sm"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="relative group/field">
                  <label className="block text-[10px] font-black text-[#f08804] uppercase tracking-[0.2em] mb-2 ml-1 opacity-80 group-focus-within/field:opacity-100 transition-opacity">Password</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    className="w-full px-6 py-4 bg-gray-50/50 border border-gray-200/80 rounded-2xl text-gray-900 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#f08804]/20 focus:border-[#f08804] focus:bg-white transition-all duration-300 shadow-sm"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <div className="relative group/field">
                  <label className="block text-[10px] font-black text-[#f08804] uppercase tracking-[0.2em] mb-2 ml-1 opacity-80 group-focus-within/field:opacity-100 transition-opacity">Confirm</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    className="w-full px-6 py-4 bg-gray-50/50 border border-gray-200/80 rounded-2xl text-gray-900 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#f08804]/20 focus:border-[#f08804] focus:bg-white transition-all duration-300 shadow-sm"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full flex justify-center py-5 px-4 border border-transparent rounded-[1.25rem] text-sm font-black text-black bg-gradient-to-r from-[#ffd814] to-[#f7ca00] hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-[#ffd814]/30 transition-all duration-400 shadow-[0_10px_25px_-5px_rgba(255,216,20,0.4)]"
              >
                <span className="relative z-10 flex items-center gap-3">
                  {loading ? 'Processing...' : adminMode ? 'ACTIVATE ADMIN ACCOUNT' : 'GET STARTED NOW'}
                  <span className="text-lg group-hover:translate-x-1 transition-transform italic">{'>>'}</span>
                </span>
              </button>
            </div>
          </form>

          <footer className="mt-10 text-center space-y-4">
            <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">
              Protected by E-Commerce Shield™
            </p>
            <div className="pt-4 border-t border-gray-100 flex justify-center gap-6 text-[10px] font-bold text-gray-400">
               <a href="#" className="hover:text-[#f08804] transition-colors uppercase tracking-widest">Help Center</a>
               <a href="#" className="hover:text-[#f08804] transition-colors uppercase tracking-widest">Merchant Policy</a>
            </div>
          </footer>
        </div>

        <div className="text-[10px] text-gray-400 text-center uppercase tracking-widest mt-10">
          Global Commerce Engine • Secure 256-bit Encryption
        </div>
      </div>
    </div>
  );
};

export default Register;


