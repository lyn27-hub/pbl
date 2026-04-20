import React, { useState, useMemo } from 'react';
import { ChevronLeft, Check, Minus, Plus } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { useNavigate } from 'react-router-dom';

// 🔍 Auto scan gambar (sama seperti Home)
const images = import.meta.glob('../assets/*.{png,jpg,jpeg}', { eager: true, as: 'url' });
const getImg = (filename) => images[`../assets/${filename}`];

// 💰 Formatter Rupiah
const formatRupiah = (price) => 
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);

// Mock Data Cart
const initialCart = [
  {
    id: 1,
    title: 'Laguna Bronzer and After Glow Lip Balm...',
    price: 100121, // Harga per item (asumsi total Rp200.243 untuk qty 2)
    qty: 2,
    checked: true,
    image: 'h2.png',
  },
  {
    id: 2,
    title: 'SKIN1004 Centella Travel Kit 5 Types...',
    price: 373230,
    qty: 1,
    checked: true,
    image: 'h3.png',
  }
];

const Cart = (props) => {
  const [cartItems, setCartItems] = useState(initialCart);
  const navigate = useNavigate();
  // Derived state
  const allChecked = cartItems.length > 0 && cartItems.every((item) => item.checked);
  const totalAmount = useMemo(() => 
    cartItems
      .filter((item) => item.checked)
      .reduce((sum, item) => sum + item.price * item.qty, 0),
    [cartItems]
  );

  // Handlers
  const toggleItem = (id) => 
    setCartItems((prev) => prev.map((item) => item.id === id ? { ...item, checked: !item.checked } : item));

  const toggleAll = () => 
    setCartItems((prev) => prev.map((item) => ({ ...item, checked: !allChecked })));

  const updateQty = (id, delta) => 
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        return { ...item, qty: Math.max(1, Math.min(10, item.qty + delta)) };
      })
    );

  return (
    <div className="min-h-screen bg-gray-50 max-w-[430px] mx-auto pb-28">
      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-white px-4 py-3 flex items-center border-b border-gray-100 shadow-sm">
        <button 
  onClick={() => navigate('/')}
  className="p-1 -ml-1 hover:bg-gray-100 rounded-full transition"
>
  <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="ml-2 text-lg font-semibold text-gray-900">My Cart</h1>
      </header>

      {/* CART LIST */}
      <div className="p-4 space-y-3">
        {cartItems.map((item) => (
          <div key={item.id} className="bg-white rounded-xl p-3 flex gap-3 shadow-sm border border-gray-100">
            {/* Checkbox */}
            <div 
              onClick={() => toggleItem(item.id)}
              className={`w-5 h-5 rounded flex items-center justify-center cursor-pointer border transition-colors mt-1 ${
                item.checked ? 'bg-blue-800 border-blue-800' : 'bg-white border-gray-300'
              }`}
            >
              {item.checked && <Check className="w-3.5 h-3.5 text-white" />}
            </div>

            {/* Image */}
            <div className="w-20 h-20 flex-shrink-0 bg-gray-50 rounded-lg overflow-hidden">
              <img src={getImg(item.image)} alt={item.title} className="w-full h-full object-contain p-1" />
            </div>

            {/* Details */}
            <div className="flex-1 flex flex-col justify-between min-w-0">
              <div>
                <h3 className="text-sm font-medium text-gray-800 line-clamp-2 leading-tight">{item.title}</h3>
                <div className="flex items-center gap-2 mt-2">
                  <button 
                    onClick={() => updateQty(item.id, -1)}
                    className="w-6 h-6 flex items-center justify-center border border-gray-200 rounded text-gray-500 hover:bg-gray-50 active:scale-95 transition"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-sm font-medium w-4 text-center">{item.qty}</span>
                  <button 
                    onClick={() => updateQty(item.id, 1)}
                    className="w-6 h-6 flex items-center justify-center border border-gray-200 rounded text-gray-500 hover:bg-gray-50 active:scale-95 transition"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Prices */}
              <div className="text-right mt-1">
                <p className="text-xs text-gray-400 line-through">{formatRupiah(item.price * item.qty + 50000)}</p>
                <p className="text-sm font-bold text-gray-900">{formatRupiah(item.price * item.qty)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* BOTTOM SUMMARY BAR */}
      <div className="fixed bottom-[72px] left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-gray-100 p-4 z-40 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 cursor-pointer" onClick={toggleAll}>
            <div className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${
              allChecked ? 'bg-blue-800 border-blue-800' : 'bg-white border-gray-300'
            }`}>
              {allChecked && <Check className="w-3.5 h-3.5 text-white" />}
            </div>
            <span className="text-sm font-medium text-gray-700">All</span>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500 mb-0.5">Total Order:</p>
            <p className="text-lg font-bold text-blue-800">{formatRupiah(totalAmount)}</p>
          </div>
        </div>
        <button className="w-full bg-blue-900 text-white py-3 rounded-xl font-semibold text-sm hover:bg-blue-800 active:scale-[0.98] transition-all shadow-md">
          Checkout
        </button>
      </div>

      <BottomNav />
    </div>
  );
};

export default Cart;