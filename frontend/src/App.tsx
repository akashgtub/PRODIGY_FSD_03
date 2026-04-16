import React, { useState } from 'react';
import Dashboard from './pages/Dashboard';
import Storefront from './pages/Storefront';
import UnifiedLogin from './pages/UnifiedLogin';
import Register from './pages/Register';
import UserDashboard from './pages/UserDashboard';
import './styles.css';

function App() {
  const [user, setUser] = useState<string | null>(null);
  const [role, setRole] = useState<'user' | 'admin' | null>(null);
  const [view, setView] = useState<'storefront' | 'login' | 'register' | 'admin' | 'user-dashboard'>('storefront');

  const handleAuth = (userName: string, userRole: 'user' | 'admin' = 'user') => {
    setUser(userName);
    setRole(userRole);
    if (userRole === 'admin') {
      setView('admin');
    } else {
      setView('user-dashboard');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setRole(null);
    setView('storefront');
  };

  return (
    <div className="App w-full h-full min-h-screen">
      {/* GLOBAL SHOPPING VIEW */}
      {view === 'storefront' && (
        <Storefront 
          user={user} 
          role={role}
          onLogout={handleLogout} 
          onGoToLogin={() => setView('login')}
          onGoToAdmin={() => role === 'admin' ? setView('admin') : setView('login')}
          onGoToUserDashboard={() => setView('user-dashboard')}
        />
      )}

      {/* UNIFIED LOGIN SELECTION */}
      {view === 'login' && (
        <UnifiedLogin 
          onLogin={handleAuth} 
          onSwitchToRegister={() => setView('register')} 
          onBackToStore={() => setView('storefront')} 
        />
      )}
      
      {view === 'register' && (
        <Register 
          onRegister={(name) => handleAuth(name, 'user')} 
          onSwitchToLogin={() => setView('login')} 
          onBackToStore={() => setView('storefront')} 
        />
      )}

      {/* SEPARATE USER DASHBOARD (BUYING) */}
      {view === 'user-dashboard' && (
        <UserDashboard 
          user={user || 'Customer'} 
          onLogout={handleLogout} 
          onBackToStore={() => setView('storefront')} 
        />
      )}

      {/* SEPARATE ADMIN DASHBOARD (ADMIN PANEL) */}
      {view === 'admin' && (
        <Dashboard 
          user={user || 'Admin'} 
          onLogout={handleLogout} 
          onGoToStore={() => setView('storefront')}
        />
      )}
    </div>
  );
}

export default App;
