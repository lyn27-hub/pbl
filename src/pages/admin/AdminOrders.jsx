import React, { useState } from 'react';
import { Eye, Search, Filter } from 'lucide-react';

const formatRupiah = (price) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);

const AdminOrders = () => {
  // Dummy Data pesanan (menyesuaikan dengan yang ada di Dashboard)
  const [orders] = useState([
    { id: '#ORD-001', customer: 'Liana Anna', date: '2026-04-15', items: 2, total: 632034, status: 'Packed' },
    { id: '#ORD-002', customer: 'Budi Santoso', date: '2026-04-14', items: 1, total: 155000, status: 'Sent' },
    { id: '#ORD-003', customer: 'Siti Aminah', date: '2026-04-14', items: 1, total: 200243, status: 'Unpaid' },
    { id: '#ORD-004', customer: 'Reza Rahardian', date: '2026-04-13', items: 3, total: 453900, status: 'Done' },
    { id: '#ORD-005', customer: 'Ahmad Dhani', date: '2026-04-12', items: 1, total: 80500, status: 'Unpaid' },
  ]);

  // Fungsi untuk memberi warna badge status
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
      
      {/* HEADER HALAMAN */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Orders Management</h1>
        <div className="flex gap-2">
          <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 flex items-center gap-2">
            <Filter className="w-4 h-4" /> Filter Status
          </button>
        </div>
      </div>

      {/* KOTAK TABEL */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        
        {/* PENCARIAN */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center bg-gray-50 rounded-lg px-3 py-2 max-w-sm border border-gray-200 focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-400 transition-all">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search order ID or customer name..."
              className="bg-transparent border-none outline-none ml-2 text-sm w-full text-gray-700"
            />
          </div>
        </div>

        {/* TABEL DATA */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                <th className="p-4 font-medium">Order ID</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Customer</th>
                <th className="p-4 font-medium">Items</th>
                <th className="p-4 font-medium">Total</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 text-sm font-bold text-gray-900">{order.id}</td>
                  <td className="p-4 text-sm text-gray-500">{order.date}</td>
                  <td className="p-4 text-sm text-gray-700">{order.customer}</td>
                  <td className="p-4 text-sm text-gray-700">{order.items} items</td>
                  <td className="p-4 text-sm font-medium text-gray-900">{formatRupiah(order.total)}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button className="p-2 text-blue-600 hover:bg-blue-50 rounded transition flex items-center gap-1 ml-auto">
                      <Eye className="w-4 h-4" /> <span className="text-xs font-medium">View Detail</span>
                    </button>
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