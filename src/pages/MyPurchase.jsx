import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

// Auto scan gambar di assets
const images = import.meta.glob('../assets/*.{png,jpg,jpeg,webp,svg}', { eager: true, as: 'url' });
const getImg = (filename) => {
  const path = `../assets/${filename}`;
  return images[path] ? images[path] : ''; 
};

const formatRupiah = (price) => 
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);

// Data Dummy Pesanan
const ordersData = [
  {
    id: 1,
    status: 'unpaid',
    title: 'Laguna Bronzer and After Glow Lip Balm...',
    qty: 1,
    originalPrice: 240000,
    price: 200243,
    image: 'h2.png',
    actionText: 'Pay',
  },
  {
    id: 2,
    status: 'packed',
    title: 'REVLON | Infrared Hair Dryer with Diffuser...',
    qty: 1,
    originalPrice: 500000,
    price: 453900,
    image: 'h4.png', // Pakai gambar yang ada dulu
    actionText: 'Viewed',
  },
  {
    id: 3,
    status: 'sent',
    title: '[Ready Stock] Glad2Glow Retinol Moisturizer...',
    qty: 2,
    originalPrice: 170000,
    price: 155000,
    image: 'h1.png',
    info: 'Est. Arrival: Apr 24 - Apr 28',
    infoBg: 'bg-blue-50 text-blue-600',
    actionText: 'Track',
  },
  {
    id: 4,
    status: 'done',
    title: '[Ready Stock] Glad2Glow Retinol Moisturizer...',
    qty: 1,
    originalPrice: 95000,
    price: 80500,
    image: 'h1.png',
    info: 'Yay! Your package has arrived',
    infoBg: 'bg-green-100 text-green-700',
    actionText: 'Review',
  },
];

const tabs = ['All', 'Unpaid', 'Packed', 'Sent', 'Done'];

const MyPurchase = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');

  // Logika Filter Tab
  const filteredOrders = activeTab === 'All' 
    ? ordersData 
    : ordersData.filter(order => order.status.toLowerCase() === activeTab.toLowerCase());

  return (
    <div className="min-h-screen bg-gray-50 max-w-[430px] mx-auto pb-28">
      
      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="px-4 py-3 flex items-center">
          <button 
            onClick={() => navigate(-1)}
            className="p-1 -ml-1 hover:bg-gray-100 rounded-full transition"
          >
            <ChevronLeft className="w-6 h-6 text-blue-900" />
          </button>
          <h1 className="ml-2 text-lg font-semibold text-gray-900">My Purchase</h1>
        </div>

        {/* TABS */}
        <div className="flex justify-between px-4 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-3 text-sm font-medium whitespace-nowrap transition-colors relative ${
                activeTab === tab ? 'text-blue-800' : 'text-gray-500'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-800 rounded-t-full" />
              )}
            </button>
          ))}
        </div>
      </header>

      {/* LIST PESANAN */}
      <div className="p-4 space-y-3">
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order) => (
            <div key={order.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              
              {/* Header Card (Status) */}
              <div className="flex justify-end mb-2">
                <span className="text-[11px] font-semibold text-blue-700 capitalize">
                  {order.status}
                </span>
              </div>

              {/* Konten Produk */}
              <div className="flex gap-3">
                <div className="w-16 h-16 flex-shrink-0 bg-gray-50 rounded-lg overflow-hidden border border-gray-100">
                  <img src={getImg(order.image)} alt={order.title} className="w-full h-full object-contain p-1" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-gray-800 line-clamp-2 leading-tight">
                    {order.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">x{order.qty}</p>
                  
                  {/* Badge Info (seperti Est. Arrival) */}
                  {order.info && (
                    <div className={`mt-2 inline-block px-2 py-1 rounded text-[10px] font-medium ${order.infoBg}`}>
                      {order.info}
                    </div>
                  )}
                </div>
              </div>

              {/* Harga & Tombol Aksi */}
              <div className="mt-4 pt-3 border-t border-gray-100 flex flex-col items-end gap-2">
                <div className="text-right">
                  {order.originalPrice && (
                    <p className="text-[10px] text-gray-400 line-through">
                      {formatRupiah(order.originalPrice)}
                    </p>
                  )}
                  <p className="text-sm font-bold text-gray-900">
                    {formatRupiah(order.price)}
                  </p>
                </div>
                
                <button className="px-5 py-1.5 border border-blue-900 text-blue-900 rounded-lg text-xs font-semibold hover:bg-blue-50 active:scale-95 transition">
                  {order.actionText}
                </button>
              </div>

            </div>
          ))
        ) : (
          <div className="text-center py-20 text-gray-400 text-sm">
            No orders found in this status.
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default MyPurchase;