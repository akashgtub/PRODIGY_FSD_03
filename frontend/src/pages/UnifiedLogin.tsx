import React, { useState } from 'react';
import { apiService } from '../services/api';
import { User, ShieldCheck } from 'lucide-react';

interface UnifiedLoginProps {
  onLogin: (name: string, role: 'user' | 'admin') => void;
  onSwitchToRegister: () => void;
  onBackToStore?: () => void;
}

const UnifiedLogin: React.FC<UnifiedLoginProps> = ({ onLogin, onSwitchToRegister, onBackToStore }) => {
  const [loginType, setLoginType] = useState<'user' | 'admin'>('user');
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
      
      const actualRole = res.role === 'admin' ? 'admin' : 'user';
      
      if (loginType === 'admin' && actualRole !== 'admin') {
        setError('Unauthorized: Credentials provided do not have Administrative privileges.');
        setLoading(false);
        return;
      }

      if (loginType === 'user' && actualRole === 'admin') {
         // Optionally allow admin to login as user, but user dashboard might be better
      }
      
      onLogin(res.user, actualRole);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Invalid identification. Please verify your credentials.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative font-sans overflow-hidden py-12 px-4 selection:bg-[#f08804] selection:text-white">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-[-1]">
        <div className={`absolute inset-0 transition-colors duration-700 ${loginType === 'admin' ? 'bg-[#0f172a]' : 'bg-[#f3f4f6]'}`}></div>
        <div className={`absolute top-[-10%] left-[-10%] w-[50%] h-[50%] opacity-20 blur-[150px] transition-all duration-700 ${loginType === 'admin' ? 'bg-blue-600' : 'bg-[#f08804]'}`}></div>
        <div className={`absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] opacity-20 blur-[150px] transition-all duration-700 animate-pulse ${loginType === 'admin' ? 'bg-purple-600' : 'bg-gray-400'}`}></div>
      </div>

      <div className="absolute top-8 right-8 z-50">
        {onBackToStore && (
          <button 
            onClick={onBackToStore} 
            className={`text-xs font-black px-6 py-3 rounded-full transition-all border shadow-sm ${loginType === 'admin' ? 'bg-white/10 text-white border-white/20 hover:bg-white/20' : 'bg-white text-gray-900 border-gray-200 hover:bg-gray-100'}`}
          >
            EXIT TO STORE
          </button>
        )}
      </div>

      <div className="max-w-md w-full space-y-10 fade-in">
        <div className="text-center group">
          <h1 className="text-6xl font-black tracking-tighter transition-colors duration-700 mb-2">
            <span className={`${loginType === 'admin' ? 'text-white' : 'text-[#131921]'}`}>E-</span>
            <span className="text-[#f08804]">COMMERCE</span>
          </h1>
          <p className={`font-bold transition-colors duration-700 ${loginType === 'admin' ? 'text-blue-400/80 uppercase tracking-[0.3em] text-[10px]' : 'text-gray-500'}`}>
            {loginType === 'admin' ? 'MANAGEMENT CONSOLE' : 'SHOPPER AUTHENTICATION'}
          </p>
        </div>

        <div className={`backdrop-blur-3xl p-1 shadow-2xl rounded-[3rem] transition-all duration-700 ${loginType === 'admin' ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-100'}`}>
          <div className="p-8 md:p-10">
            {/* Toggle Switch */}
            <div className="flex bg-gray-100/50 p-1.5 rounded-2xl mb-10 relative">
              <div 
                className={`absolute top-1.5 bottom-1.5 left-1.5 right-1.5 w-[calc(50%-6px)] bg-white rounded-xl shadow-md transition-all duration-300 ease-out z-0 ${loginType === 'admin' ? 'translate-x-full' : 'translate-x-0'}`}
              />
              <button 
                onClick={() => { setLoginType('user'); setError(''); }}
                className={`flex-1 flex items-center justify-center gap-2 py-3 text-xs font-black z-10 transition-colors duration-300 ${loginType === 'user' ? 'text-[#f08804]' : 'text-gray-500'}`}
              >
                <User size={16} /> USER LOGIN
              </button>
              <button 
                onClick={() => { setLoginType('admin'); setError(''); }}
                className={`flex-1 flex items-center justify-center gap-2 py-3 text-xs font-black z-10 transition-colors duration-300 ${loginType === 'admin' ? 'text-blue-500' : 'text-gray-500'}`}
              >
                <ShieldCheck size={16} /> ADMIN PORTAL
              </button>
            </div>

            <div className="mb-8">
              <h2 className={`text-3xl font-black tracking-tight ${loginType === 'admin' ? 'text-white' : 'text-gray-900'}`}>
                {loginType === 'admin' ? 'Staff Authentication' : 'Welcome Back'}
              </h2>
              <p className={`text-sm mt-1 font-medium ${loginType === 'admin' ? 'text-gray-400' : 'text-gray-500'}`}>
                {loginType === 'admin' ? 'Secure access for authorized personnel only' : 'Enter your credentials to access your dashboard'}
              </p>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-500 px-5 py-4 rounded-2xl text-xs font-bold mb-8 flex items-center gap-3 animate-shake">
                <span>⚠️</span> {error}
              </div>
            )}

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div className="group/input">
                  <label className={`block text-[10px] font-black uppercase tracking-widest mb-2 ml-1 transition-colors ${loginType === 'admin' ? 'text-blue-400' : 'text-[#f08804]'}`}>Identification Email</label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    className={`w-full px-6 py-5 rounded-[1.5rem] border outline-none transition-all duration-300 ${loginType === 'admin' ? 'bg-black/50 border-white/10 text-white placeholder:text-gray-700 focus:border-blue-500' : 'bg-gray-50 border-gray-100 text-gray-900 focus:bg-white focus:border-[#f08804]'}`}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="group/input">
                  <label className={`block text-[10px] font-black uppercase tracking-widest mb-2 ml-1 transition-colors ${loginType === 'admin' ? 'text-blue-400' : 'text-[#f08804]'}`}>Secure Password</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    className={`w-full px-6 py-5 rounded-[1.5rem] border outline-none transition-all duration-300 ${loginType === 'admin' ? 'bg-black/50 border-white/10 text-white placeholder:text-gray-700 focus:border-blue-500' : 'bg-gray-50 border-gray-100 text-gray-900 focus:bg-white focus:border-[#f08804]'}`}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-5 rounded-2xl font-black text-sm transition-all duration-300 shadow-xl hover:-translate-y-0.5 active:translate-y-0 ${loginType === 'admin' ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-900/40' : 'bg-gradient-to-r from-[#ffd814] to-[#f7ca00] text-black shadow-[#f0c14b]/30'}`}
              >
                {loading ? 'Validating Session...' : loginType === 'admin' ? 'ENTER COMMAND CENTER' : 'ACCESS BUYER DASHBOARD'}
              </button>
            </form>
          </div>

          <footer className={`p-6 text-center border-t rounded-b-[3rem] transition-colors duration-700 ${loginType === 'admin' ? 'bg-white/5 border-white/10' : 'bg-gray-50 border-gray-100'}`}>
            <p className={`text-xs font-bold ${loginType === 'admin' ? 'text-gray-500' : 'text-gray-400'}`}>
              {loginType === 'admin' ? 'Restricted Staff Area • Internal IP Logged' : 'New to E-Commerce?'}
              {loginType === 'user' && (
                <button onClick={onSwitchToRegister} className="ml-2 text-[#f08804] hover:underline hover:text-[#c45500]">Create account</button>
              )}
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default UnifiedLogin;
