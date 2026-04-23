import React from 'react';
import { DollarSign, ShoppingCart, Package, ArrowUpRight } from 'lucide-react';

const formatRupiah = (price) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);

const AdminDashboard = () => {
  // Dummy Data Statistik
  const stats = [
    { title: 'Total Revenue', value: 12500000, icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100' },
    { title: 'Total Orders', value: 145, icon: ShoppingCart, color: 'text-blue-600', bg: 'bg-blue-100' },
    { title: 'Active Products', value: 24, icon: Package, color: 'text-purple-600', bg: 'bg-purple-100' },
  ];

  // Dummy Data Pesanan Terbaru
  const recentOrders = [
    { id: '#ORD-001', customer: 'Liana Anna', date: '2026-04-15', total: 632034, status: 'Packed' },
    { id: '#ORD-002', customer: 'Budi Santoso', date: '2026-04-14', total: 155000, status: 'Sent' },
    { id: '#ORD-003', customer: 'Siti Aminah', date: '2026-04-14', total: 200243, status: 'Unpaid' },
    { id: '#ORD-004', customer: 'Reza Rahardian', date: '2026-04-13', total: 453900, status: 'Done' },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Unpaid': return 'bg-red-100 text-red-700';
      case 'Packed': return 'bg-yellow-100 text-yellow-700';
      case 'Sent': return 'bg-blue-100 text-blue-700';
      case 'Done': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50">
          Download Report
        </button>
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
              <div className={`w-14 h-14 rounded-full flex items-center justify-center ${stat.bg}`}>
                <Icon className={`w-7 h-7 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stat.title === 'Total Revenue' ? formatRupiah(stat.value) : stat.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* RECENT ORDERS TABLE */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-900">Recent Orders</h2>
          <button className="text-blue-600 text-sm font-medium flex items-center hover:text-blue-800">
            View All <ArrowUpRight className="w-4 h-4 ml-1" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                <th className="p-4 font-medium">Order ID</th>
                <th className="p-4 font-medium">Customer</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Total</th>
                <th className="p-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 text-sm font-bold text-gray-900">{order.id}</td>
                  <td className="p-4 text-sm text-gray-700">{order.customer}</td>
                  <td className="p-4 text-sm text-gray-500">{order.date}</td>
                  <td className="p-4 text-sm font-medium text-gray-900">{formatRupiah(order.total)}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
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

export default AdminDashboard;