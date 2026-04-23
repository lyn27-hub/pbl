import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import Navbar from '../components/Navbar';

const images = import.meta.glob('../assets/*.{png,jpg,jpeg,webp,svg}', { eager: true, as: 'url' });
const getImg = (filename) => images[`../assets/${filename}`] ? images[`../assets/${filename}`] : ''; 

const formatRupiah = (price) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);

const ordersData = [
  { id: 1, status: 'unpaid', title: 'Laguna Bronzer and After Glow...', qty: 1, originalPrice: 240000, price: 200243, image: 'h2.png', actionText: 'Pay' },
  { id: 2, status: 'packed', title: 'REVLON | Infrared Hair Dryer...', qty: 1, originalPrice: 500000, price: 453900, image: 'h4.png', actionText: 'Viewed' },
  { id: 3, status: 'sent', title: '[Ready Stock] Glad2Glow Retinol...', qty: 2, originalPrice: 170000, price: 155000, image: 'h1.png', info: 'Est. Arrival: Apr 24 - Apr 28', infoBg: 'bg-blue-50 text-blue-600', actionText: 'Track' },
  { id: 4, status: 'done', title: '[Ready Stock] Glad2Glow Retinol...', qty: 1, originalPrice: 95000, price: 80500, image: 'h1.png', info: 'Yay! Your package has arrived', infoBg: 'bg-green-100 text-green-700', actionText: 'Review' },
];

const tabs = ['All', 'Unpaid', 'Packed', 'Sent', 'Done'];

const MyPurchase = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');
  const filteredOrders = activeTab === 'All' ? ordersData : ordersData.filter(order => order.status.toLowerCase() === activeTab.toLowerCase());

  return (
    <div className="min-h-screen bg-gray-50 w-full pb-28 md:pb-12">
      <div className="hidden md:block"><Navbar /></div>
      
      <header className="md:hidden sticky top-0 z-40 bg-white border-b shadow-sm flex items-center px-4 py-3">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1"><ChevronLeft className="w-6 h-6 text-blue-900" /></button>
        <h1 className="ml-2 text-lg font-semibold">My Purchase</h1>
      </header>

      <main className="max-w-7xl mx-auto md:px-8 mt-4 md:mt-8">
        <h1 className="hidden md:block text-2xl font-bold text-gray-900 mb-6">Order History</h1>
        
        {/* TABS */}
        <div className="bg-white md:rounded-xl md:shadow-sm border-b md:border px-4 flex overflow-x-auto no-scrollbar mb-6">
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`py-4 px-6 text-sm font-medium whitespace-nowrap relative transition-colors ${activeTab === tab ? 'text-blue-800 font-bold' : 'text-gray-500 hover:text-gray-900'}`}>
              {tab}
              {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-800" />}
            </button>
          ))}
        </div>

        {/* LIST PESANAN - GRID PADA DESKTOP */}
        <div className="px-4 md:px-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => (
              <div key={order.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 flex flex-col">
                <div className="flex justify-end mb-3">
                  <span className="text-xs font-bold text-blue-700 capitalize bg-blue-50 px-2 py-1 rounded">{order.status}</span>
                </div>
                <div className="flex gap-4 mb-4">
                  <div className="w-20 h-20 flex-shrink-0 bg-gray-50 rounded-lg border p-1"><img src={getImg(order.image)} alt={order.title} className="w-full h-full object-contain" /></div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-gray-800 line-clamp-2">{order.title}</h3>
                    <p className="text-xs text-gray-500 mt-1">Qty: {order.qty}</p>
                    {order.info && <div className={`mt-2 inline-block px-2 py-1 rounded text-[10px] font-medium ${order.infoBg}`}>{order.info}</div>}
                  </div>
                </div>
                <div className="mt-auto pt-4 border-t flex justify-between items-center">
                  <div>
                    {order.originalPrice && <p className="text-[10px] text-gray-400 line-through">{formatRupiah(order.originalPrice)}</p>}
                    <p className="text-base font-bold text-gray-900">{formatRupiah(order.price)}</p>
                  </div>
                  <button className="px-6 py-2 bg-blue-50 text-blue-900 border border-blue-200 rounded-lg text-xs font-bold hover:bg-blue-900 hover:text-white transition">{order.actionText}</button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-gray-400 text-sm">No orders found.</div>
          )}
        </div>
      </main>
      <BottomNav />
    </div>
  );
};
export default MyPurchase;