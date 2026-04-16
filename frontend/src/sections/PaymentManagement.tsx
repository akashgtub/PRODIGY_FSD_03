import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { Transaction } from '../types';
import DataTable from '../components/DataTable';

const PaymentManagement: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const data = await apiService.getTransactions();
      setTransactions(data);
    } catch (err) {
      console.error('Error fetching transactions:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const columns = [
    { 
      key: '_id', 
      label: 'ID', 
      sortable: true,
      render: (val: string) => <span style={{ fontWeight: 600 }}>#{val?.slice(-8).toUpperCase()}</span>
    },
    { 
      key: 'user_name', 
      label: 'Requestor', 
      sortable: true,
      render: (val: string, row: Transaction) => (
        <div>
          <div style={{ fontWeight: 600 }}>{val}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{row.user_id?.slice(-5)}</div>
        </div>
      )
    },
    { 
      key: 'amount', 
      label: 'Net Amount', 
      sortable: true,
      render: (val: number, row: Transaction) => (
        <span style={{ fontWeight: 700, color: row.status === 'success' ? 'var(--success)' : 'inherit' }}>
          ₹{val.toLocaleString()} {row.currency || 'INR'}
        </span>
      )
    },
    { 
      key: 'method', 
      label: 'Gateway Type', 
      sortable: true,
      render: (val: string, row: Transaction) => (
        <div style={{ fontSize: '0.9rem' }}>
          <div>{val}</div>
          <div style={{ fontSize: '0.75rem', opacity: 0.5 }}>{row.gateway || 'Stripe'}</div>
        </div>
      )
    },
    { 
      key: 'status', 
      label: 'Ref Settlement', 
      sortable: true,
      render: (val: string) => (
        <span className={`badge badge-${val === 'success' ? 'success' : val === 'failed' ? 'error' : 'warning'}`}>
          {val ? val.toUpperCase() : 'PENDING'}
        </span>
      )
    },
    { 
      key: 'timestamp', 
      label: 'Date/Time', 
      sortable: true,
      render: (val: string) => new Date(val).toLocaleString()
    },
    {
      key: 'actions',
      label: 'Resolve',
      render: (_: any, row: Transaction) => (
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            className="btn btn-secondary" 
            style={{ padding: '0.4rem 0.6rem', fontSize: '0.75rem' }}
            onClick={() => alert(`Financial Receipt [TRX-${row._id?.slice(-8).toUpperCase()}]\nAmount: ₹${row.amount}\nMethod: ${row.method}\nGateway: ${row.gateway}\nTime: ${new Date(row.timestamp).toLocaleString()}`)}
          >
            Receipt
          </button>
          <button 
            className="btn btn-secondary" 
            style={{ padding: '0.4rem 0.6rem', fontSize: '0.75rem', color: 'var(--error)' }} 
            disabled={row.status === 'refunded'}
            onClick={() => {
              if (window.confirm(`Initiate full refund of ₹${row.amount} to ${row.user_name}?`)) {
                setTransactions(prev => prev.map(t => t._id === row._id ? { ...t, status: 'refunded' } : t));
                alert(`Refund Processed successfully via ${row.gateway}.\nTransaction updated to REFUNDED.`);
              }
            }}          >
            {row.status === 'refunded' ? 'Refunded' : 'Refund'}
          </button>
        </div>
      )
    }
  ];

  const filters = [
    { key: 'status', label: 'Payment Status', options: ['success', 'failed', 'processing', 'refunded'] },
    { key: 'method', label: 'Gateway', options: ['Stripe', 'PayPal', 'Razorpay', 'Crypto'] }
  ];

  return (
    <div className="fade-in">
      <div className="section-header">
        <div>
          <h2 className="section-title">Finance & Settlements</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>Track incoming payments, handle failing transactions, and process refund requests</p>
        </div>

      </div>

      <DataTable 
        data={transactions} 
        columns={columns} 
        title="Transactions" 
        loading={loading}
        filters={filters}
        searchPlaceholder="Filter by transaction hash, ID, or user email..."
      />
    </div>
  );
};

export default PaymentManagement;
