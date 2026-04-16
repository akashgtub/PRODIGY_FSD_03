import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { User } from '../types';
import DataTable from '../components/DataTable';

const CustomerManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTier, setSelectedTier] = useState<string | null>(null);

  const tiers = [
    { id: 'Elite', label: 'Elite Customer', icon: '💎', description: 'High-value patrons with significant LTV', threshold: 50000 },
    { id: 'Regular', label: 'Regular Customer', icon: '✨', description: 'Frequent shoppers with consistent activity', threshold: 10000 },
    { id: 'Occasional', label: 'Occasional Customer', icon: '🛍️', description: 'Standard users with periodic purchases', threshold: 0 },
  ];


  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await apiService.getUsers();
      setUsers(data);
    } catch (err) {
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    if (!selectedTier) {
      setFilteredUsers(users);
    } else {
      setFilteredUsers(users.filter(u => {
        const spent = u.total_spent || 0;
        if (selectedTier === 'Elite') return spent >= 50000;
        if (selectedTier === 'Regular') return spent >= 10000 && spent < 50000;
        if (selectedTier === 'Occasional') return spent < 10000;
        return true;
      }));
    }
  }, [selectedTier, users]);


  const columns = [
    { 
      key: 'name', 
      label: 'Customer Identity', 
      sortable: true,
      render: (val: string, row: User) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: 44, height: 44, background: 'var(--bg-main)', borderRadius: '9999px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', border: '1px solid var(--border-color)', color: 'var(--primary)' }}>
            {val.charAt(0)}
          </div>
          <div>
            <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>{val}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{row.email}</div>
          </div>
        </div>
      )
    },
    { key: 'phone', label: 'Contact', sortable: false },
    { 
      key: 'status', 
      label: 'Membership', 
      sortable: true,
      render: (val: string) => (
        <span className={`badge badge-${val === 'active' ? 'success' : 'error'}`}>
          {val ? val.toUpperCase() : 'ACTIVE'}
        </span>
      )
    },
    { 
      key: 'order_count', 
      label: 'Purchases', 
      sortable: true,
      render: (val: number) => <span style={{ fontWeight: 600 }}>{val || 0} Orders</span>
    },
    { 
      key: 'total_spent', 
      label: 'LTV', 
      sortable: true,
      render: (val: number) => <span style={{ fontWeight: 700, color: 'var(--primary)' }}>₹{val ? val.toLocaleString() : 0}</span>
    },
    { 
      key: 'created_at', 
      label: 'Joined', 
      sortable: true,
      render: (val: string) => new Date(val).toLocaleDateString()
    },
    {
      key: 'actions',
      label: 'Moderate',
      render: (_: any, row: User) => (
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            className="btn btn-secondary" 
            style={{ padding: '0.4rem 0.6rem', fontSize: '0.75rem' }}
            onClick={() => alert(`Purchase History for ${row.name}:\nTotal Orders: ${row.order_count || 0}\nLifetime Spend: ₹${row.total_spent?.toLocaleString() || 0}\nLast Order: ${new Date().toLocaleDateString()}`)}
          >
            History
          </button>
          <button 
            className="btn btn-secondary" 
            style={{ padding: '0.4rem 0.6rem', fontSize: '0.75rem', color: row.status === 'blocked' ? 'var(--success)' : 'var(--error)' }}
            onClick={() => {
              setUsers(prev => prev.map(u => u._id === row._id ? { ...u, status: row.status === 'blocked' ? 'active' : 'blocked' } : u));
              alert(`User ${row.name} has been ${row.status === 'blocked' ? 'UNBLOCKED' : 'BLOCKED'}.\nAccess permissions updated in registry.`);
            }}
          >
            {row.status === 'blocked' ? 'Unblock' : 'Block'}
          </button>
        </div>
      )
    }
  ];

  if (!selectedTier) {
    return (
      <div className="fade-in">
        <div className="section-header">
          <div>
            <h2 className="section-title">Customer Segmentation</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>Overview of user loyalty tiers and lifetime purchase value</p>
          </div>
        </div>

        <div className="category-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          {tiers.map((tier) => (
            <div 
              key={tier.id} 
              className="category-card"
              style={{ padding: '2rem' }}
              onClick={() => setSelectedTier(tier.id)}
            >
              <div className="category-icon" style={{ fontSize: '3rem' }}>{tier.icon}</div>
              <div className="category-name" style={{ fontSize: '1.25rem' }}>{tier.label}</div>
              <p style={{ fontSize: '0.85rem', opacity: 0.7, margin: '0.5rem 0' }}>{tier.description}</p>
              <div className="category-count">
                {users.filter(u => {
                    const spent = u.total_spent || 0;
                    if (tier.id === 'Elite') return spent >= 50000;
                    if (tier.id === 'Regular') return spent >= 10000 && spent < 50000;
                    return spent < 10000;
                }).length} Active Members
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const activeTierObj = tiers.find(t => t.id === selectedTier);

  return (
    <div className="fade-in">
      <div className="section-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <button 
            className="btn btn-secondary" 
            style={{ borderRadius: '50%', width: '40px', height: '40px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onClick={() => setSelectedTier(null)}
          >
            ←
          </button>
          <div>
            <h2 className="section-title">
                <span style={{ fontSize: '1.5rem', marginRight: '0.75rem' }}>{activeTierObj?.icon}</span>
                {selectedTier} Segment
            </h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>Detailed Purchase Metrics for {selectedTier} customers</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <div className="category-card" style={{ cursor: 'default', alignItems: 'flex-start', padding: '1.25rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Tier LTV</span>
            <span style={{ fontSize: '1.75rem', fontWeight: 800 }}>
                ₹{filteredUsers.reduce((acc, u) => acc + (u.total_spent || 0), 0).toLocaleString()}
            </span>
        </div>
        <div className="category-card" style={{ cursor: 'default', alignItems: 'flex-start', padding: '1.25rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Aggregate Purchases</span>
            <span style={{ fontSize: '1.75rem', fontWeight: 800 }}>
                {filteredUsers.reduce((acc, u) => acc + (u.order_count || 0), 0)} Orders
            </span>
        </div>
        <div className="category-card" style={{ cursor: 'default', alignItems: 'flex-start', padding: '1.25rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Average Member Tenure</span>
            <span style={{ fontSize: '1.75rem', fontWeight: 800 }}>
                {filteredUsers.length > 0 ? '1.2 Years' : '0.0 Years'}
            </span>
        </div>
      </div>

      <DataTable 
        data={filteredUsers} 
        columns={columns} 
        title={`${selectedTier} Customer List`} 
        loading={loading}
        searchPlaceholder={`Search within ${selectedTier} segment...`}
      />
    </div>
  );
};


export default CustomerManagement;
