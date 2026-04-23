import React from 'react';
import { ChevronLeft, MapPin, ChevronRight, Truck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const images = import.meta.glob('../assets/*.{png,jpg,jpeg,webp,svg}', { eager: true, as: 'url' });
const getImg = (filename) => images[`../assets/${filename}`] ? images[`../assets/${filename}`] : ''; 

const formatRupiah = (price) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);

const Checkout = () => {
  const navigate = useNavigate();
  const address = { name: 'Liana Anna', street: 'JL. Solo Raya', city: 'Solo, 63153', country: 'Indonesia' };
  const checkoutItems = [
    { id: 1, title: 'Laguna Bronzer and After Glow Lip Balm...', price: 200243, qty: 1, image: 'h2.png', originalPrice: 240000 },
    { id: 2, title: 'SKIN1004 Centella Travel Kit 5 Types...', price: 373230, qty: 1, image: 'h3.png' }
  ];

  const subtotal = 573473; const shipping = 55561; const serviceFee = 3000; const total = subtotal + shipping + serviceFee;

  return (
    <div className="min-h-screen bg-gray-50 w-full pb-28 md:pb-12 relative">
      <div className="hidden md:block"><Navbar /></div>
      
      <header className="md:hidden sticky top-0 z-40 bg-white px-4 py-3 flex items-center border-b">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1"><ChevronLeft className="w-6 h-6 text-blue-900" /></button>
        <h1 className="ml-2 text-lg font-semibold text-gray-900">Checkout</h1>
      </header>

      <main className="max-w-7xl mx-auto md:px-8 md:py-8 flex flex-col lg:flex-row gap-8">
        <div className="flex-1 space-y-4 md:space-y-6">
          <div onClick={() => navigate('/edit-address')} className="bg-white p-4 md:p-6 rounded-xl shadow-sm flex items-start gap-3 cursor-pointer hover:bg-gray-50 border">
            <MapPin className="w-5 h-5 md:w-6 md:h-6 text-blue-900 mt-1 flex-shrink-0" />
            <div className="flex-1">
              <h2 className="text-base md:text-lg font-bold text-gray-900 mb-1">{address.name}</h2>
              <p className="text-xs md:text-sm text-gray-600 leading-relaxed">{address.street}<br/>{address.city}<br/>{address.country}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400 mt-2" />
          </div>

          <div className="bg-white rounded-xl shadow-sm border p-4 md:p-6 space-y-4">
            {checkoutItems.map((item) => (
              <div key={item.id} className="flex gap-4 pb-4 border-b last:border-0 last:pb-0">
                <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 bg-gray-50 rounded-lg overflow-hidden border">
                  <img src={getImg(item.image)} alt={item.title} className="w-full h-full object-contain p-1" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <h3 className="text-sm md:text-base font-medium text-gray-800 line-clamp-2">{item.title}</h3>
                  <div className="flex justify-between items-end">
                    <p className="text-xs md:text-sm text-gray-500">x{item.qty}</p>
                    <div className="text-right">
                      {item.originalPrice && <p className="text-[10px] text-gray-400 line-through">{formatRupiah(item.originalPrice)}</p>}
                      <p className="text-sm md:text-base font-bold text-gray-900">{formatRupiah(item.price)}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-blue-50 rounded-xl p-4 flex items-center gap-3 border border-blue-100">
            <Truck className="w-5 h-5 text-blue-900" />
            <span className="text-sm font-bold text-blue-900">Est. June 4 - June 11</span>
          </div>
        </div>

        {/* PAYMENT DETAILS */}
        <div className="w-full lg:w-96">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm sticky top-24">
            <h3 className="text-base font-bold text-gray-900 mb-6">Payment Details</h3>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-sm text-gray-600"><span>Order Subtotal</span><span>{formatRupiah(subtotal)}</span></div>
              <div className="flex justify-between text-sm text-gray-600"><span>Shipping Subtotal</span><span>{formatRupiah(shipping)}</span></div>
              <div className="flex justify-between text-sm text-gray-600"><span>Service Fee</span><span>{formatRupiah(serviceFee)}</span></div>
            </div>
            <div className="flex justify-between text-lg font-bold text-gray-900 pt-4 border-t mb-8">
              <span>Total Pembayaran</span><span className="text-blue-900">{formatRupiah(total)}</span>
            </div>
            <button onClick={() => navigate('/payment')} className="hidden md:block w-full bg-blue-900 text-white py-4 rounded-xl font-bold hover:bg-blue-800 transition shadow-md">
              Checkout Now
            </button>
          </div>
        </div>
      </main>

      {/* MOBILE BOTTOM BAR */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t p-4 z-40 flex justify-between items-center shadow-lg">
        <div className="text-right flex-1 mr-4">
          <p className="text-[10px] text-gray-500 font-medium">Total Order:</p>
          <p className="text-base font-bold text-blue-900">{formatRupiah(total)}</p>
        </div>
        <button onClick={() => navigate('/payment')} className="bg-blue-900 text-white px-8 py-3 rounded-lg font-bold text-sm">Checkout</button>
      </div>
    </div>
  );
};
export default Checkout;