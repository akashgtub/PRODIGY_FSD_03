import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import ProductManagement from '../sections/ProductManagement';
import VendorManagement from '../sections/VendorManagement';
import OrderManagement from '../sections/OrderManagement';
import CustomerManagement from '../sections/CustomerManagement';
import PaymentManagement from '../sections/PaymentManagement';
import '../styles.css';

interface DashboardProps {
  user: string;
  onLogout: () => void;
  onGoToStore?: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout, onGoToStore }) => {
  const [activeSection, setActiveSection] = useState('products');

  const renderSection = () => {
    switch (activeSection) {
      case 'products':
        return <ProductManagement />;
      case 'vendors':
        return <VendorManagement />;
      case 'orders':
        return <OrderManagement />;
      case 'customers':
        return <CustomerManagement />;
      case 'payments':
        return <PaymentManagement />;
      default:
        return <ProductManagement />;
    }
  };

  return (
    <div className="admin-layout">
      <Sidebar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
        onLogout={onLogout}
        user={user}
      />

      <main className="main-content">
        <header className="top-bar">
          <div className="top-bar-left">
            <h1 className="page-title">{activeSection.toUpperCase()}</h1>
          </div>
          <div className="top-bar-right" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            {onGoToStore && (
              <button 
                onClick={onGoToStore}
                className="btn btn-primary"
                style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
              >
                Go to Storefront
              </button>
            )}
            <div className="admin-profile" style={{ textAlign: 'right' }}>
              <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{user}</span>
              <span style={{ fontSize: '0.75rem', opacity: 0.6, display: 'block' }}>Super Admin</span>
            </div>
          </div>
        </header>

        <div className="section-viewport fade-in">
          {renderSection()}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

