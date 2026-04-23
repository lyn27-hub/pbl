import React, { useState } from 'react';
import { Search, Mail, Phone, MoreVertical } from 'lucide-react';

const formatRupiah = (price) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);

const AdminCustomers = () => {
  // Dummy Data Pelanggan
  const [customers] = useState([
    { id: 'CUST-001', name: 'Liana Anna', email: 'lianaanna968@gmail.com', phone: '083223789875', totalOrders: 12, totalSpent: 2450000, joined: '2025-10-12' },
    { id: 'CUST-002', name: 'Budi Santoso', email: 'budi.santoso@email.com', phone: '081234567890', totalOrders: 5, totalSpent: 850000, joined: '2026-01-05' },
    { id: 'CUST-003', name: 'Siti Aminah', email: 'siti.ami@email.com', phone: '085678901234', totalOrders: 1, totalSpent: 200243, joined: '2026-04-14' },
    { id: 'CUST-004', name: 'Reza Rahardian', email: 'reza.r@email.com', phone: '089876543210', totalOrders: 8, totalSpent: 3200000, joined: '2025-11-20' },
  ]);

  return (
    <div className="space-y-6">
      
      {/* HEADER HALAMAN */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Customers</h1>
        <div className="text-sm text-gray-500 font-medium">
          Total: <span className="text-blue-900 font-bold">{customers.length}</span> active customers
        </div>
      </div>

      {/* KOTAK TABEL */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        
        {/* PENCARIAN */}
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50/50">
          <div className="flex items-center bg-white rounded-lg px-3 py-2 w-full max-w-md border border-gray-200 focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-400 transition-all shadow-sm">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search customer name, email, or phone..."
              className="bg-transparent border-none outline-none ml-2 text-sm w-full text-gray-700"
            />
          </div>
        </div>

        {/* TABEL DATA */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-200">
                <th className="p-4 font-medium">Customer Details</th>
                <th className="p-4 font-medium">Contact Info</th>
                <th className="p-4 font-medium text-center">Orders</th>
                <th className="p-4 font-medium text-right">Total Spent</th>
                <th className="p-4 font-medium text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {customers.map((customer) => (
                <tr key={customer.id} className="hover:bg-blue-50/50 transition-colors">
                  
                  {/* Profil Pelanggan */}
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-900 flex items-center justify-center font-bold text-sm flex-shrink-0">
                        {customer.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">{customer.name}</p>
                        <p className="text-xs text-gray-500">Joined: {customer.joined}</p>
                      </div>
                    </div>
                  </td>

                  {/* Kontak */}
                  <td className="p-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Mail className="w-3.5 h-3.5 text-gray-400" /> {customer.email}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Phone className="w-3.5 h-3.5 text-gray-400" /> {customer.phone}
                      </div>
                    </div>
                  </td>

                  {/* Jumlah Pesanan */}
                  <td className="p-4 text-center">
                    <span className="inline-flex items-center justify-center bg-gray-100 text-gray-800 text-xs font-bold px-2.5 py-1 rounded-full">
                      {customer.totalOrders}
                    </span>
                  </td>

                  {/* Total Belanja */}
                  <td className="p-4 text-right">
                    <p className="text-sm font-bold text-blue-900">{formatRupiah(customer.totalSpent)}</p>
                  </td>

                  {/* Aksi */}
                  <td className="p-4 text-center">
                    <button className="p-2 text-gray-400 hover:text-gray-800 rounded-full hover:bg-gray-100 transition-colors">
                      <MoreVertical className="w-5 h-5 mx-auto" />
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

export default AdminCustomers;