import React, { useState } from 'react';
import { ChevronLeft, Lock } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

const PinVerification = () => {
  const navigate = useNavigate();
  const { action } = useParams(); // 'email' atau 'phone'
  const [pin, setPin] = useState('');

  // Judul dinamis berdasarkan aksi
  const title = action === 'email' ? 'Change E-mail' : 'Change Handphone';

  const handlePinChange = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, ''); // Hanya angka
    if (val.length <= 6) {
      setPin(val);
      // Simulasi sukses jika PIN sudah 6 digit
      if (val.length === 6) {
        console.log('PIN verifikasi sukses untuk:', action);
        // Kembali ke profil
        setTimeout(() => navigate('/MyAccount'), 500); 
      }
    }
  };

  return (
    <div className="min-h-screen bg-white max-w-[430px] mx-auto">
      
      {/* HEADER */}
      <header className="px-4 py-3 flex items-center">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-blue-900" />
        </button>
        <h1 className="ml-2 text-lg font-semibold text-gray-900">{title}</h1>
      </header>

      {/* PIN AREA */}
      <div className="flex flex-col items-center mt-12 px-6">
        <div className="bg-blue-900 p-3 rounded-full mb-4">
          <Lock className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-base font-bold text-gray-900 mb-8">
          Enter your 6-digit Storefront PIN
        </h2>

        {/* Simulasi Input PIN Visual */}
        <div className="relative w-full max-w-[240px]">
          {/* Input asli disembunyikan tapi tetap bisa diketik */}
          <input 
            type="tel"
            autoFocus
            value={pin}
            onChange={handlePinChange}
            className="absolute inset-0 opacity-0 cursor-text w-full z-10"
          />
          {/* Tampilan Titik PIN */}
          <div className="flex justify-between border-b-2 border-gray-300 pb-2">
            {[1, 2, 3, 4, 5, 6].map((index) => (
              <div 
                key={index} 
                className={`w-3 h-3 rounded-full ${
                  pin.length >= index ? 'bg-blue-900' : 'bg-gray-300'
                } transition-colors`}
              />
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};

export default PinVerification;