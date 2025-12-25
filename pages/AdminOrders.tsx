
import React from 'react';
import { Order, OrderStatus } from '../types';
import { Search, Eye, Download, MoreVertical, Clock } from 'lucide-react';

interface Props {
  orders: Order[];
  updateStatus: (id: string, status: OrderStatus) => void;
}

const AdminOrders: React.FC<Props> = ({ orders, updateStatus }) => {
  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.PENDING: return 'bg-orange-100 text-orange-600';
      case OrderStatus.CONFIRMED: return 'bg-blue-100 text-blue-600';
      case OrderStatus.SHIPPED: return 'bg-indigo-100 text-indigo-600';
      case OrderStatus.DELIVERED: return 'bg-green-100 text-green-600';
      case OrderStatus.CANCELLED: return 'bg-red-100 text-red-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-gray-900 mb-1">Orders</h1>
          <p className="text-gray-500">Track and manage customer orders worldwide.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="bg-white border border-gray-100 px-4 py-2 rounded-xl text-sm font-bold flex items-center hover:bg-gray-50 transition">
            <Download className="w-4 h-4 mr-2" /> Export CSV
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Order ID, Customer Name..." 
              className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-2xl outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-sm font-medium text-gray-400">
               <Clock className="w-4 h-4 mr-1" />
               Latest: {new Date().toLocaleDateString()}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-50">
                <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Order ID</th>
                <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Customer</th>
                <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Amount</th>
                <th className="px-6 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {orders.map(order => (
                <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-5">
                    <span className="font-bold text-indigo-600">#{order.id}</span>
                    <p className="text-[10px] text-gray-400 mt-1 font-medium">{order.date}</p>
                  </td>
                  <td className="px-6 py-5">
                    <p className="font-bold text-gray-900 leading-tight">{order.customer.name}</p>
                    <p className="text-xs text-gray-400 truncate max-w-[200px]">{order.customer.email}</p>
                  </td>
                  <td className="px-6 py-5">
                    <div className="relative group inline-block">
                      <select 
                        value={order.status}
                        onChange={(e) => updateStatus(order.id, e.target.value as OrderStatus)}
                        className={`appearance-none px-4 py-1.5 rounded-full text-xs font-bold outline-none cursor-pointer pr-8 border-none ${getStatusColor(order.status)}`}
                      >
                        {Object.values(OrderStatus).map(status => (
                          <option key={status} value={status} className="text-gray-900">{status}</option>
                        ))}
                      </select>
                      <div className="absolute right-3 top-2 pointer-events-none opacity-50">
                        <MoreVertical className="w-3 h-3" />
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <p className="font-black text-gray-900">${order.total.toFixed(2)}</p>
                    <p className="text-xs text-gray-400">{order.paymentMethod}</p>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center space-x-3">
                      <button className="p-2 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition group">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 bg-gray-50 text-gray-400 rounded-xl hover:bg-gray-100 hover:text-gray-900 transition">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;
