import React, { useState, useMemo } from 'react';
import { ChevronLeft, Check, Minus, Plus } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

const images = import.meta.glob('../assets/*.{png,jpg,jpeg}', { eager: true, as: 'url' });
const getImg = (filename) => images[`../assets/${filename}`];

const formatRupiah = (price) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);

const initialCart = [
  { id: 1, title: 'Laguna Bronzer and After Glow Lip Balm...', price: 100121, qty: 2, checked: true, image: 'h2.png' },
  { id: 2, title: 'SKIN1004 Centella Travel Kit 5 Types...', price: 373230, qty: 1, checked: true, image: 'h3.png' }
];

const Cart = (props) => {
  const [cartItems, setCartItems] = useState(initialCart);
  const navigate = useNavigate();
  const allChecked = cartItems.length > 0 && cartItems.every((item) => item.checked);
  const totalAmount = useMemo(() => cartItems.filter((item) => item.checked).reduce((sum, item) => sum + item.price * item.qty, 0), [cartItems]);

  const toggleItem = (id) => setCartItems((prev) => prev.map((item) => item.id === id ? { ...item, checked: !item.checked } : item));
  const toggleAll = () => setCartItems((prev) => prev.map((item) => ({ ...item, checked: !allChecked })));
  const updateQty = (id, delta) => setCartItems((prev) => prev.map((item) => item.id === id ? { ...item, qty: Math.max(1, Math.min(10, item.qty + delta)) } : item));

  return (
    <div className="min-h-screen bg-gray-50 w-full pb-28 md:pb-0 relative">
      <div className="hidden md:block"><Navbar /></div>
      
      <header className="md:hidden sticky top-0 z-40 bg-white px-4 py-3 flex items-center border-b border-gray-100 shadow-sm">
        <button onClick={() => navigate('/')} className="p-1 -ml-1 hover:bg-gray-100 rounded-full transition"><ChevronLeft className="w-6 h-6 text-gray-700" /></button>
        <h1 className="ml-2 text-lg font-semibold text-gray-900">My Cart</h1>
      </header>

      <main className="max-w-7xl mx-auto md:px-8 md:py-8 flex flex-col lg:flex-row gap-8">
        <div className="flex-1 p-4 md:p-0 space-y-3">
          {cartItems.map((item) => (
            <div key={item.id} className="bg-white rounded-xl p-3 md:p-4 flex gap-3 md:gap-4 shadow-sm border border-gray-100 items-center">
              <div onClick={() => toggleItem(item.id)} className={`w-5 h-5 rounded flex items-center justify-center cursor-pointer border transition-colors ${item.checked ? 'bg-blue-800 border-blue-800' : 'bg-white border-gray-300'}`}>
                {item.checked && <Check className="w-3.5 h-3.5 text-white" />}
              </div>
              <div className="w-20 h-20 md:w-24 md:h-24 flex-shrink-0 bg-gray-50 rounded-lg overflow-hidden border">
                <img src={getImg(item.image)} alt={item.title} className="w-full h-full object-contain p-1" />
              </div>
              <div className="flex-1 flex flex-col justify-between min-w-0">
                <h3 className="text-sm md:text-base font-medium text-gray-800 line-clamp-2">{item.title}</h3>
                <div className="flex justify-between items-end mt-2">
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 md:w-8 md:h-8 flex items-center justify-center border rounded text-gray-500 hover:bg-gray-50 transition"><Minus className="w-3 h-3 md:w-4 md:h-4" /></button>
                    <span className="text-sm font-medium w-4 text-center">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 md:w-8 md:h-8 flex items-center justify-center border rounded text-gray-500 hover:bg-gray-50 transition"><Plus className="w-3 h-3 md:w-4 md:h-4" /></button>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400 line-through">{formatRupiah(item.price * item.qty + 50000)}</p>
                    <p className="text-sm md:text-lg font-bold text-gray-900">{formatRupiah(item.price * item.qty)}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SUMMARY DESKTOP */}
        <div className="hidden lg:block w-96">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm sticky top-24">
            <h2 className="text-lg font-bold mb-6">Ringkasan Belanja</h2>
            <div className="flex justify-between mb-8 text-lg font-bold text-gray-900 pt-4 border-t">
              <span>Total Harga</span>
              <span className="text-blue-900">{formatRupiah(totalAmount)}</span>
            </div>
            <button onClick={() => navigate('/checkout')} className="w-full py-4 bg-blue-900 text-white font-bold rounded-xl hover:bg-blue-800 transition">Checkout</button>
          </div>
        </div>
      </main>

      {/* MOBILE BOTTOM SUMMARY */}
      <div className="lg:hidden fixed bottom-[72px] left-0 right-0 max-w-md mx-auto bg-white border-t p-4 z-40 shadow-lg">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 cursor-pointer" onClick={toggleAll}>
            <div className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${allChecked ? 'bg-blue-800 border-blue-800' : 'bg-white border-gray-300'}`}>
              {allChecked && <Check className="w-3.5 h-3.5 text-white" />}
            </div>
            <span className="text-sm font-medium text-gray-700">All</span>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500 mb-0.5">Total Order:</p>
            <p className="text-lg font-bold text-blue-800">{formatRupiah(totalAmount)}</p>
          </div>
        </div>
        <button onClick={() => navigate('/checkout')} className="w-full bg-blue-900 text-white py-3 rounded-xl font-semibold hover:bg-blue-800 transition">Checkout</button>
      </div>

      <BottomNav />
    </div>
  );
};
export default Cart;