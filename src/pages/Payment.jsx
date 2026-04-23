import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Payment = () => {
  const navigate = useNavigate();
  const orderTotal = "Rp632.034";
  const uniqueCode = "2736495765";

  const handleWhatsApp = () => {
    const adminPhone = "6287852330624";
    const message = `Halo, saya ingin menyelesaikan pembayaran pesanan dengan Kode: *${uniqueCode}* senilai *${orderTotal}*.`;
    window.open(`https://wa.me/${adminPhone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 w-full flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
        <header className="px-4 py-4 flex items-center border-b">
          <button onClick={() => navigate(-1)} className="p-1 absolute"><ChevronLeft className="w-6 h-6 text-gray-700" /></button>
          <h1 className="text-lg font-bold text-gray-900 mx-auto">Payment</h1>
        </header>

        <div className="bg-[#dbeafe] px-6 py-5 flex justify-between items-center">
          <span className="text-sm md:text-base font-bold text-gray-900">Total Order:</span>
          <span className="text-xl font-bold text-[#1e3a8a]">{orderTotal}</span>
        </div>

        <div className="p-6 md:p-8">
          <p className="text-[11px] md:text-xs font-bold text-center text-red-600 mb-6 bg-red-50 p-2 rounded-lg">Pay within 23:58:54</p>
          <p className="text-sm md:text-base text-gray-800 font-medium mb-8 text-center">Complete your payment via WhatsApp using the code below.</p>
          <div className="mb-8 text-center">
            <p className="text-sm text-gray-500 font-bold mb-2">Code</p>
            <div className="bg-gray-50 border border-gray-200 py-4 rounded-xl">
              <p className="text-3xl font-bold text-gray-900 tracking-widest">{uniqueCode}</p>
            </div>
          </div>
          <div className="space-y-3">
            <button onClick={handleWhatsApp} className="w-full bg-[#1e3a8a] text-white py-4 rounded-xl font-bold hover:bg-blue-800 transition shadow-md">WhatsApp</button>
            <button onClick={() => navigate('/')} className="w-full bg-gray-100 text-gray-600 py-4 rounded-xl font-bold hover:bg-gray-200 transition">Leave this page</button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Payment;