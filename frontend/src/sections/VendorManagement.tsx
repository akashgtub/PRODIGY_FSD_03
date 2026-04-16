import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { Vendor } from '../types';
import DataTable from '../components/DataTable';

const VendorManagement: React.FC = () => {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [filteredVendors, setFilteredVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTier, setSelectedTier] = useState<string | null>(null);

  const tiers = [
    { id: 'Elite', label: 'Elite Vendor', icon: '🏆', description: 'Top performers with high sales volume', threshold: 500000 },
    { id: 'Growth', label: 'Growth Vendor', icon: '📈', description: 'Expanding sellers with steady traction', threshold: 100000 },
    { id: 'Emerging', label: 'Emerging Vendor', icon: '🚀', description: 'New arrivals and niche specialists', threshold: 0 },

  ];


  const fetchVendors = async () => {
    try {
      setLoading(true);
      const data = await apiService.getVendors();
      setVendors(data);
    } catch (err) {
      console.error('Error fetching vendors:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  useEffect(() => {
    if (!selectedTier) {
      setFilteredVendors(vendors);
    } else {
      setFilteredVendors(vendors.filter(v => {
        const sales = v.total_sales || 0;
        if (selectedTier === 'Elite') return sales >= 500000;
        if (selectedTier === 'Growth') return sales >= 100000 && sales < 500000;
        if (selectedTier === 'Emerging') return sales < 100000;
        return true;
      }));
    }
  }, [selectedTier, vendors]);


  const columns = [
    { 
      key: 'company', 
      label: 'Vendor / Brand', 
      sortable: true,
      render: (val: string, row: Vendor) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: 44, height: 44, background: 'var(--bg-main)', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1rem', border: '1px solid var(--border-color)', color: 'var(--primary)' }}>
            {val.charAt(0)}
          </div>
          <div>
            <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>{val}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{row.email}</div>
          </div>
        </div>
      )
    },
    { 
      key: 'kyc_status', 
      label: 'Verification', 
      sortable: true,
      render: (val: string) => (
        <span className={`badge badge-${val === 'verified' ? 'success' : val === 'pending' ? 'warning' : 'error'}`}>
          {val ? val.toUpperCase() : 'PENDING'}
        </span>
      )
    },
    { 
      key: 'rating', 
      label: 'Performance', 
      sortable: true,
      render: (val: number) => (
        <div>
          <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            {val} <span style={{ color: 'var(--warning)' }}>⭐</span>
          </div>
          <div className="performance-indicator" style={{ width: '80px' }}>
            <div className="performance-fill" style={{ width: `${(val/5)*100}%` }}></div>
          </div>
        </div>
      )
    },
    { 
      key: 'total_sales', 
      label: 'Volume', 
      sortable: true,
      render: (val: number) => <span style={{ fontWeight: 600 }}>₹{val ? val.toLocaleString() : 0}</span>
    },
    { 
      key: 'commission_rate', 
      label: 'Comm.', 
      sortable: true,
      render: (val: number) => <span>{val || 10}%</span>
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_: any, row: Vendor) => (
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            className="btn btn-secondary" 
            style={{ padding: '0.4rem 0.6rem', fontSize: '0.75rem' }}
            onClick={() => alert(`Vendor Profile: ${row.company}\nOwner: ${row.name}\nEmail: ${row.email}\nKYC: ${row.kyc_status?.toUpperCase()}`)}
          >
            Details
          </button>
          <button 
            className="btn btn-primary" 
            style={{ padding: '0.4rem 0.6rem', fontSize: '0.75rem' }}
            onClick={() => alert(`Processing payout of ₹${row.balance?.toLocaleString() || 0} to ${row.company}.\nSettlement initiated to recorded bank account.`)}
          >
            Payout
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
            <h2 className="section-title">Vendor Network</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>Overview of global seller performance and tiered rankings</p>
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
                {vendors.filter(v => {
                    const sales = v.total_sales || 0;
                    if (tier.id === 'Elite') return sales >= 500000;
                    if (tier.id === 'Growth') return sales >= 100000 && sales < 500000;
                    return sales < 100000;
                }).length} Active Partners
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
                {selectedTier} Tier
            </h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>Performance Metrics & Vendor List for {selectedTier} status</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <div className="category-card" style={{ cursor: 'default', alignItems: 'flex-start', padding: '1.25rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Tier Volume</span>
            <span style={{ fontSize: '1.75rem', fontWeight: 800 }}>
                ₹{filteredVendors.reduce((acc, v) => acc + (v.total_sales || 0), 0).toLocaleString()}
            </span>
        </div>
        <div className="category-card" style={{ cursor: 'default', alignItems: 'flex-start', padding: '1.25rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Avg Rate & Comm.</span>
            <span style={{ fontSize: '1.75rem', fontWeight: 800 }}>
                {filteredVendors.length > 0 
                  ? (filteredVendors.reduce((acc, v) => acc + (v.commission_rate || 0), 0) / filteredVendors.length).toFixed(1)
                  : '0'}%
            </span>
        </div>
        <div className="category-card" style={{ cursor: 'default', alignItems: 'flex-start', padding: '1.25rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Partnership Health</span>
            <span style={{ fontSize: '1.75rem', fontWeight: 800 }}>
                {filteredVendors.length > 0
                  ? (filteredVendors.reduce((acc, v) => acc + (v.rating || 0), 0) / filteredVendors.length).toFixed(2)
                  : '0.00'} ⭐
            </span>
        </div>
      </div>

      <DataTable 
        data={filteredVendors} 
        columns={columns} 
        title={`${selectedTier} Vendors`} 
        loading={loading}
        searchPlaceholder={`Search within ${selectedTier} tier...`}
      />
    </div>
  );
};


export default VendorManagement;
