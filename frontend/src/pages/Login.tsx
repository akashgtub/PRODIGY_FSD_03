import React, { useState } from 'react';
import { apiService } from '../services/api';

interface LoginProps {
  onLogin: (name: string, role: 'user') => void;
  onSwitchToRegister: () => void;
  onBackToStore?: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onSwitchToRegister, onBackToStore }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      setLoading(true);
      const res = await apiService.login({ email, password });
      
      // Strict User Enforcement
      if (res.role === 'admin') {
        setError('Please use the Admin Portal to login with staff credentials.');
        setLoading(false);
        return;
      }
      
      onLogin(res.user, 'user');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Invalid email or password.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative font-sans overflow-hidden py-12">
      {/* Animated Background */}
      <div className="absolute inset-0 z-[-1]">
        <div className="absolute inset-0 bg-[#eaeded]"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#f08804] opacity-20 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#232f3e] opacity-20 blur-[120px]"></div>
      </div>

      <div className="absolute top-6 right-6 flex gap-4 z-50">
        {onBackToStore && (
          <button onClick={onBackToStore} className="text-xs font-bold text-gray-600 hover:text-white hover:bg-red-500 bg-white/80 backdrop-blur-md border border-gray-200 rounded-full px-5 py-2.5 transition-all shadow-sm">
            BACK TO SHOP
          </button>
        )}
      </div>

      <div className="max-w-md w-full space-y-8 p-4 fade-in">
        <div className="text-center">
          <h1 className="text-5xl font-black tracking-tighter text-[#131921] drop-shadow-sm mb-2">
            E-<span className="text-[#f08804]">COMMERCE</span>
          </h1>
          <p className="text-gray-500 font-medium">Your global marketplace awaits</p>
        </div>

        <div className="bg-white/95 backdrop-blur-3xl p-10 rounded-[2.5rem] shadow-[0_22px_70px_rgba(0,0,0,0.1)] border border-white/60 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-[6px] bg-gradient-to-r from-[#f08804] via-[#febd69] to-[#f08804]"></div>
          
          <h2 className="text-3xl font-black text-gray-900 tracking-tight mb-8">Sign in</h2>
          
          {error && (
            <div className="bg-red-50/50 backdrop-blur-sm border border-red-100 text-red-600 px-5 py-4 rounded-2xl text-sm mb-8 flex items-center gap-3">
              <span className="text-xl">⚠️</span> {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-[10px] font-black text-[#f08804] uppercase tracking-[0.2em] mb-2 ml-1 opacity-80">Email Address</label>
              <input
                type="email"
                required
                className="w-full px-6 py-4 bg-gray-50/50 border border-gray-200 rounded-2xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#f08804] transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-[#f08804] uppercase tracking-[0.2em] mb-2 ml-1 opacity-80">Password</label>
              <input
                type="password"
                required
                className="w-full px-6 py-4 bg-gray-50/50 border border-gray-200 rounded-2xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#f08804] transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 rounded-2xl font-black text-sm text-black bg-gradient-to-r from-[#ffd814] to-[#f7ca00] shadow-lg hover:shadow-xl transition-all"
            >
              {loading ? 'Authenticating...' : 'SIGN IN NOW'}
            </button>
          </form>

          <footer className="mt-10 text-center">
            <p className="text-sm text-gray-500 font-medium">
              New here? 
              <button onClick={onSwitchToRegister} className="ml-2 font-bold text-[#f08804] hover:underline">Create an account</button>
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default Login;
