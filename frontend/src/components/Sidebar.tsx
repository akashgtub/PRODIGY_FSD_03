import React from 'react';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  onLogout: () => void;
  user: string;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection, onLogout, user }) => {
  const menuItems = [
    { id: 'products', label: '📦 Products', description: 'Catalog & Inventory' },
    { id: 'vendors', label: '🏪 Vendors', description: 'Seller Performance' },
    { id: 'orders', label: '🛒 Orders', description: 'Shipments & Refunds' },
    { id: 'customers', label: '👥 Customers', description: 'Profiles & History' },
    { id: 'payments', label: '💳 Payments', description: 'Transactions & Payouts' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
          <span className="logo-text">ADMIN PANEL</span>
      </div>
      <nav className="sidebar-nav">
        <ul>
          {menuItems.map((item) => (
            <li 
              key={item.id} 
              className={activeSection === item.id ? 'active' : ''}
              onClick={() => setActiveSection(item.id)}
            >
              <div className="nav-item-content">
                <span className="nav-label">{item.label}</span>
                <span className="nav-desc" style={{ 
                  display: 'block', 
                  fontSize: '0.7rem', 
                  opacity: 0.6,
                  marginTop: '0.2rem'
                }}>{item.description}</span>
              </div>
            </li>
          ))}
        </ul>
      </nav>
      <div className="sidebar-footer" style={{ padding: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: 32, height: 32, background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
              {user.charAt(0)}
            </div>
            <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{user}</span>
          </div>
          <button 
            className="btn btn-secondary" 
            style={{ width: '100%', background: 'rgba(255,255,255,0.05)', color: '#fff', border: 'none' }}
            onClick={onLogout}
          >
            Sign Out
          </button>
      </div>
    </aside>
  );
};

export default Sidebar;

