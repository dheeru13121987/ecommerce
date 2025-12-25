
import React, { useState, useEffect } from 'react';
import { Product, Order, OrderStatus } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { ShoppingBag, TrendingUp, Users, Package, AlertTriangle, Sparkles } from 'lucide-react';
import { gemini } from '../services/geminiService';

interface Props {
  products: Product[];
  orders: Order[];
}

const AdminDashboard: React.FC<Props> = ({ products, orders }) => {
  const [aiInsights, setAiInsights] = useState<string>('Analyzing your store performance...');
  const [isAiLoading, setIsAiLoading] = useState(true);

  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0);
  const pendingOrders = orders.filter(o => o.status === OrderStatus.PENDING).length;
  const lowStockProducts = products.filter(p => p.stock < 20).length;

  useEffect(() => {
    const fetchAiInsights = async () => {
      const dataForAi = {
        totalRevenue,
        orderCount: orders.length,
        categories: [...new Set(products.map(p => p.category))]
      };
      const insights = await gemini.analyzeStorePerformance(dataForAi);
      setAiInsights(insights);
      setIsAiLoading(false);
    };
    fetchAiInsights();
  }, []);

  // Mock chart data
  const salesData = [
    { name: 'Mon', sales: 4000 },
    { name: 'Tue', sales: 3000 },
    { name: 'Wed', sales: 2000 },
    { name: 'Thu', sales: 2780 },
    { name: 'Fri', sales: 1890 },
    { name: 'Sat', sales: 2390 },
    { name: 'Sun', sales: 3490 },
  ];

  const StatCard = ({ icon: Icon, label, value, color }: any) => (
    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
      <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center mb-4`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <p className="text-gray-500 text-sm font-medium mb-1">{label}</p>
      <p className="text-3xl font-black text-gray-900">{value}</p>
    </div>
  );

  return (
    <div className="p-8">
      <header className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-3xl font-black text-gray-900 mb-1">Store Overview</h1>
          <p className="text-gray-500">Welcome back, Admin. Here's what's happening today.</p>
        </div>
        <div className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center">
          <TrendingUp className="w-4 h-4 mr-2" /> Live Reports
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard icon={TrendingUp} label="Total Revenue" value={`$${totalRevenue.toLocaleString()}`} color="bg-green-500" />
        <StatCard icon={ShoppingBag} label="Orders" value={orders.length} color="bg-indigo-500" />
        <StatCard icon={Users} label="Customers" value="1,240" color="bg-orange-500" />
        <StatCard icon={Package} label="Total Products" value={products.length} color="bg-blue-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold">Revenue Trends</h3>
            <select className="bg-gray-50 border-none rounded-lg text-xs font-bold px-3 py-1 outline-none">
              <option>Last 7 Days</option>
              <option>Monthly</option>
            </select>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="sales" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insights & Alerts */}
        <div className="space-y-8">
          <div className="bg-gradient-to-br from-indigo-900 to-indigo-700 p-8 rounded-3xl text-white shadow-xl">
            <div className="flex items-center space-x-2 mb-6">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <h3 className="text-lg font-bold">Smart Insights</h3>
            </div>
            {isAiLoading ? (
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                <span className="text-indigo-200">Processing live data...</span>
              </div>
            ) : (
              <p className="text-indigo-100 text-sm leading-relaxed whitespace-pre-wrap">
                {aiInsights}
              </p>
            )}
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold mb-6 flex items-center">
              <AlertTriangle className="w-5 h-5 text-orange-500 mr-2" />
              Action Required
            </h3>
            <div className="space-y-4">
              {pendingOrders > 0 && (
                <div className="flex items-center justify-between p-4 bg-orange-50 rounded-2xl border border-orange-100">
                  <span className="text-sm text-orange-700 font-medium">{pendingOrders} New Orders</span>
                  <button className="text-xs font-black text-orange-900 underline">Process</button>
                </div>
              )}
              {lowStockProducts > 0 && (
                <div className="flex items-center justify-between p-4 bg-red-50 rounded-2xl border border-red-100">
                  <span className="text-sm text-red-700 font-medium">{lowStockProducts} Low Stock Items</span>
                  <button className="text-xs font-black text-red-900 underline">Restock</button>
                </div>
              )}
              {pendingOrders === 0 && lowStockProducts === 0 && (
                <p className="text-sm text-gray-400 text-center py-4 italic">No urgent tasks at the moment!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
