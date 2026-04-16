import React, { useState, useEffect } from 'react';
import { Package, User, Heart, Settings, LogOut, ShoppingBag, Clock } from 'lucide-react';
import { apiService } from '../services/api';
import { Order } from '../types';

interface UserDashboardProps {
  user: string;
  onLogout: () => void;
  onBackToStore: () => void;
}

const UserDashboard: React.FC<UserDashboardProps> = ({ user, onLogout, onBackToStore }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserOrders = async () => {
      try {
        setLoading(true);
        const allOrders = await apiService.getOrders();
        // Simple client-side filtering for this demo
        // In a real app, the backend would handle this with user_id
        const userOrders = allOrders.filter(o => o.user_name === user);
        setOrders(userOrders);
      } catch (err) {
        console.error('Error fetching user orders:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchUserOrders();
  }, [user]);

  return (
    <div className="min-h-screen bg-[#eaeded] font-sans">
      {/* Premium Header */}
      <nav className="bg-[#131921] text-white px-8 py-4 flex items-center justify-between sticky top-0 z-50">
        <h1 className="text-2xl font-black tracking-tight cursor-pointer" onClick={onBackToStore}>
          E-<span className="text-[#f08804]">COMMERCE</span>
        </h1>
        <div className="flex items-center gap-8">
          <button onClick={onBackToStore} className="text-sm font-bold hover:text-[#f08804] transition-colors">CONTINUE SHOPPING</button>
          <div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md">
            <User size={18} className="text-[#f08804]" />
            <span className="text-sm font-bold">{user}</span>
          </div>
          <button onClick={onLogout} className="text-sm font-bold text-red-400 hover:text-red-300 transition-colors flex items-center gap-2">
            <LogOut size={18} /> LOGOUT
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <aside className="lg:col-span-1 space-y-4">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
             <div className="text-center mb-8">
               <div className="w-20 h-20 bg-gradient-to-br from-[#f08804] to-[#febd69] rounded-full mx-auto flex items-center justify-center text-white text-3xl font-black mb-4">
                 {user.charAt(0)}
               </div>
               <h2 className="text-xl font-bold">{user}</h2>
               <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">Prime Member</p>
             </div>
             
             <div className="space-y-1">
               {['Overview', 'Order History', 'Wishlist', 'Returns', 'Profile Settings'].map((item, idx) => (
                 <button key={idx} className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-bold transition-all ${idx === 0 ? 'bg-[#f08804]/10 text-[#f08804]' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}>
                   {item}
                 </button>
               ))}
             </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="lg:col-span-3 space-y-8">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-5">
              <div className="bg-blue-50 p-4 rounded-2xl text-blue-500"><Package size={24} /></div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Active Orders</p>
                <p className="text-2xl font-black">2</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-5">
              <div className="bg-orange-50 p-4 rounded-2xl text-orange-500"><Heart size={24} /></div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Wishlist</p>
                <p className="text-2xl font-black">15</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-5">
              <div className="bg-green-50 p-4 rounded-2xl text-green-500"><ShoppingBag size={24} /></div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Rewards</p>
                <p className="text-2xl font-black">450 pts</p>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold flex items-center gap-3"><Clock size={20} className="text-[#f08804]" /> Recent Orders</h3>
              <button className="text-sm font-bold text-blue-500 hover:underline">View All</button>
            </div>
            
            <div className="space-y-4">
               {loading ? (
                 <div className="text-center py-10 text-gray-400">Syncing with server...</div>
               ) : orders.length === 0 ? (
                 <div className="text-center py-10 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-100">
                    <ShoppingBag size={48} className="mx-auto text-gray-200 mb-4" />
                    <p className="text-gray-400 font-bold">You haven't placed any orders yet.</p>
                 </div>
               ) : (
                 orders.map((order, idx) => (
                   <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between p-6 rounded-2xl bg-gray-50/50 border border-gray-100 hover:border-[#f08804]/30 transition-all group">
                     <div className="flex items-center gap-6">
                       <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#f08804]">
                         <Package size={32} />
                       </div>
                       <div>
                         <p className="font-black text-gray-900 group-hover:text-[#f08804] transition-colors">#{order._id?.slice(-8).toUpperCase()}</p>
                         <p className="text-xs text-gray-400 font-bold">{new Date(order.created_at || Date.now()).toLocaleDateString()} • {order.items?.length || 0} Items</p>
                       </div>
                     </div>
                     <div className="mt-4 md:mt-0 flex items-center gap-6">
                       <span className="text-lg font-black text-gray-900 pr-2 border-r">₹{order.total_amount?.toLocaleString()}</span>
                       <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${order.order_status === 'delivered' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                          {order.order_status || 'PENDING'}
                       </span>
                       <button className="p-3 bg-white hover:bg-gray-100 rounded-xl shadow-sm transition-all text-gray-500">
                          <Settings size={18} />
                       </button>
                     </div>
                   </div>
                 ))
               )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default UserDashboard;
