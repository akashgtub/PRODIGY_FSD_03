import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { Order } from '../types';
import DataTable from '../components/DataTable';
import { X, Printer, Download, CheckCircle2, ShieldCheck, Mail } from 'lucide-react';

const OrderManagement: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await apiService.getOrders();
      setOrders(data);
    } catch (err) {
      console.error('Error fetching orders:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 30000);
    return () => clearInterval(interval);
  }, []);

  const columns = [
    { 
      key: '_id', 
      label: 'Order ID', 
      sortable: true,
      render: (val: string) => <span style={{ fontWeight: 700 }}>#{val?.slice(-8).toUpperCase()}</span>
    },
    { 
      key: 'user_name', 
      label: 'Customer', 
      sortable: true,
      render: (val: string, row: Order) => (
        <div>
          <div style={{ fontWeight: 600 }}>{val}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{row.user_id?.slice(-5)}</div>
        </div>
      )
    },
    { 
      key: 'total_amount', 
      label: 'Grand Total', 
      sortable: true,
      render: (val: number) => <span style={{ fontWeight: 600 }}>₹{val.toLocaleString()}</span>
    },
    { 
      key: 'order_status', 
      label: 'Shipment Status', 
      sortable: true,
      render: (val: string) => (
        <span className={`badge badge-${val === 'delivered' ? 'success' : val === 'pending' ? 'warning' : 'info'}`}>
          {val ? val.toUpperCase() : 'PROCESSING'}
        </span>
      )
    },
    { 
      key: 'payment_status', 
      label: 'Payment', 
      sortable: true,
      render: (val: string) => (
        <span className={`badge badge-${val === 'completed' ? 'success' : val === 'failed' ? 'error' : 'warning'}`}>
          {val ? val.toUpperCase() : 'PENDING'}
        </span>
      )
    },
    { 
      key: 'created_at', 
      label: 'Date Placed', 
      sortable: true,
      render: (val: string) => new Date(val).toLocaleDateString()
    },
    {
      key: 'actions',
      label: 'Manage',
      render: (_: any, row: Order) => (
        <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
          <button 
            className="btn btn-secondary" 
            style={{ padding: '0.4rem 0.6rem', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px' }}
            onClick={() => setSelectedOrder(row)}
          >
            📄 Invoice
          </button>
          
          {row.order_status === 'pending' ? (
             <button 
                className="btn btn-primary" 
                style={{ padding: '0.4rem 0.6rem', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', background: 'var(--success)', borderColor: 'var(--success)' }}
                onClick={async () => {
                   try {
                     await apiService.updateOrderStatus(row._id!, 'shipped');
                     setOrders(prev => prev.map(o => o._id === row._id ? { ...o, order_status: 'shipped' } : o));
                     alert(`Order ${row._id?.slice(-8).toUpperCase()} marked as SHIPPED.`);
                   } catch (err) {
                      console.error('Failed to update status:', err);
                   }
                }}
             >
                📦 Ship Now
             </button>
          ) : (
             <button 
                className="btn btn-secondary" 
                style={{ padding: '0.4rem 0.6rem', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px' }}
                onClick={() => alert(`Tracking details for Order ${row._id?.slice(-8).toUpperCase()}`)}
             >
                🚛 Track
             </button>
          )}
        </div>
      )
    }
  ];

  const filters = [
    { key: 'order_status', label: 'Order Status', options: ['pending', 'shipped', 'delivered', 'cancelled', 'returned'] },
    { key: 'payment_status', label: 'Payment Status', options: ['pending', 'completed', 'failed', 'refunded'] }
  ];

  return (
    <div className="fade-in relative min-h-screen">
      <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 className="section-title">Order Fulfillment</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>Process logistics and generate tax-compliant invoices</p>
        </div>
        <button onClick={fetchOrders} className="btn btn-secondary" disabled={loading}>
          {loading ? 'Refreshing...' : '🔄 Refresh Orders'}
        </button>
      </div>

      <DataTable 
        data={orders} 
        columns={columns} 
        title="Orders" 
        loading={loading}
        filters={filters}
        searchPlaceholder="Filter by Order ID or User..."
      />

      {/* Invoice Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2rem] shadow-2xl relative">
            <button 
              onClick={() => setSelectedOrder(null)}
              className="absolute top-6 right-6 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors z-50"
            >
              <X size={20} />
            </button>

            <div className="p-8 md:p-12">
              <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 border-b pb-8">
                <div>
                  <h1 className="text-4xl font-black tracking-tight text-gray-900 mb-2">
                    E-<span className="text-[#f08804]">COMMERCE</span>
                  </h1>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Global Logistics & Fulfillment</p>
                </div>
                <div className="text-right">
                  <h2 className="text-xl font-black text-gray-800">TAX INVOICE</h2>
                  <p className="text-sm font-bold text-[#f08804]">#{selectedOrder._id?.slice(-12).toUpperCase()}</p>
                </div>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
                <div className="space-y-4 font-sans">
                  <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b pb-2">Billed To</h3>
                  <div>
                    <p className="text-lg font-bold text-gray-900">{selectedOrder.user_name}</p>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {selectedOrder.shipping_address || '123 E-Commerce St, Tech Park\nBengaluru, Karnataka 560001'}
                    </p>
                    <p className="text-sm text-gray-500 font-medium mt-2 flex items-center gap-2">
                       <Mail size={14} /> {selectedOrder.user_id || 'customer@example.in'}
                    </p>
                    {selectedOrder.phone_number && (
                      <p className="text-sm text-gray-500 font-medium mt-1 flex items-center gap-2">
                         <span className="text-[10px] font-bold text-gray-400 uppercase">Phone:</span> {selectedOrder.phone_number}
                      </p>
                    )}
                  </div>
                </div>
                <div className="space-y-4 font-sans md:text-right">
                   <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b pb-2">Order Summary</h3>
                   <div className="grid grid-cols-2 gap-y-2 text-sm">
                      <span className="text-gray-400">Date Issued:</span>
                      <span className="font-bold">{new Date(selectedOrder.created_at || Date.now()).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                      <span className="text-gray-400">Status:</span>
                      <span className={`font-black uppercase tracking-tighter ${selectedOrder.order_status === 'delivered' ? 'text-green-600' : 'text-[#f08804]'}`}>
                        {selectedOrder.order_status || 'PENDING'}
                      </span>
                      <span className="text-gray-400">Payment:</span>
                      <span className="font-bold text-blue-600">{selectedOrder.payment_method || 'Credit Card'}</span>
                   </div>
                </div>
              </div>

              <table className="w-full text-left border-collapse mb-12">
                <thead>
                  <tr className="bg-gray-50 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    <th className="py-4 px-6 rounded-l-2xl">Description</th>
                    <th className="py-4 px-6 text-center">Qty</th>
                    <th className="py-4 px-6 text-right">Unit Price</th>
                    <th className="py-4 px-6 text-right rounded-r-2xl">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 italic">
                  {(selectedOrder.items || []).map((item, idx) => (
                    <tr key={idx} className="group hover:bg-gray-50/50 transition-colors">
                      <td className="py-6 px-6">
                        <p className="font-bold text-gray-900 group-hover:text-[#f08804] transition-colors">{item.product_name}</p>
                        <p className="text-[10px] text-gray-400 not-italic font-bold tracking-wider">SKU: {item.product_id?.slice(-6).toUpperCase()}</p>
                      </td>
                      <td className="py-6 px-6 text-center font-bold">x{item.quantity}</td>
                      <td className="py-6 px-6 text-right text-gray-500 font-medium">₹{item.price?.toLocaleString()}</td>
                      <td className="py-6 px-6 text-right font-black text-gray-900">₹{(item.price * item.quantity).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="flex flex-col md:flex-row justify-between items-end gap-12 pt-8 border-t">
                 <div className="bg-blue-50/50 p-6 rounded-2xl flex items-center gap-4 border border-blue-100 flex-1 w-full md:w-auto">
                    <ShieldCheck className="text-blue-500" size={32} />
                    <div>
                       <p className="text-xs font-black text-blue-900 uppercase tracking-widest">Secure Fulfillment</p>
                       <p className="text-[10px] text-blue-700 font-medium">Verified for taxation and regional compliance (GST IN: 29AAAAA0000A1Z5)</p>
                    </div>
                 </div>

                 <div className="w-full md:w-80 space-y-3 font-sans">
                    <div className="flex justify-between text-sm text-gray-500 font-medium">
                       <span>Taxable Amount (Subtotal):</span>
                       <span>₹{selectedOrder.total_amount?.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-400">
                       <span>CGST (2.5%):</span>
                       <span>₹{(selectedOrder.total_amount * 0.025).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-400 border-b pb-4">
                       <span>SGST (2.5%):</span>
                       <span>₹{(selectedOrder.total_amount * 0.025).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                       <span className="text-lg font-black text-gray-900">Grand Total:</span>
                       <div className="text-right">
                          <span className="text-2xl font-black text-[#b12704]">₹{(selectedOrder.total_amount * 1.05).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Inclusive of GST</p>
                       </div>
                    </div>
                 </div>
              </div>

              <footer className="mt-16 flex flex-wrap gap-4 pt-8 border-t border-dashed">
                 <button className="flex items-center gap-2 px-6 py-3 bg-[#131921] text-white rounded-xl text-sm font-bold hover:bg-[#232f3e] transition-all shadow-md">
                   <Printer size={16} /> Print Copy
                 </button>
                 <button className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-800 rounded-xl text-sm font-bold hover:bg-gray-200 transition-all">
                   <Download size={16} /> Download PDF
                 </button>
                 <div className="ml-auto flex items-center gap-2 text-green-600">
                    <CheckCircle2 size={18} />
                    <span className="text-xs font-black uppercase tracking-widest">System Authenticated</span>
                 </div>
              </footer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderManagement;
