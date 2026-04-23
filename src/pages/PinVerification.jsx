import React, { useState } from 'react';
import { ChevronLeft, Lock } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

const PinVerification = () => {
  const navigate = useNavigate();
  const { action } = useParams();
  const [pin, setPin] = useState('');

  const title = action === 'email' ? 'Change E-mail' : 'Change Handphone';

  const handlePinChange = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, ''); 
    if (val.length <= 6) {
      setPin(val);
      if (val.length === 6) {
        setTimeout(() => navigate('/MyAccount'), 500); 
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 w-full flex flex-col md:items-center md:justify-center md:py-10">
      <div className="w-full max-w-lg bg-white md:rounded-2xl md:shadow-lg overflow-hidden border-t md:border border-gray-100 min-h-screen md:min-h-[500px] flex flex-col">
        
        {/* HEADER */}
        <header className="px-4 py-4 flex items-center border-b border-gray-100 bg-white">
          <button onClick={() => navigate(-1)} className="p-1 -ml-1">
            <ChevronLeft className="w-6 h-6 text-blue-900" />
          </button>
          <h1 className="ml-2 text-lg font-semibold text-gray-900">{title}</h1>
        </header>

        {/* PIN AREA */}
        <div className="flex flex-col items-center justify-center flex-1 p-6 md:p-10 bg-white">
          <div className="bg-blue-900 p-4 rounded-full mb-6 shadow-md">
            <Lock className="w-8 h-8 md:w-10 md:h-10 text-white" />
          </div>
          <h2 className="text-base md:text-lg font-bold text-gray-900 mb-10 text-center">
            Enter your 6-digit Storefront PIN
          </h2>

          <div className="relative w-full max-w-[280px]">
            <input 
              type="tel"
              autoFocus
              value={pin}
              onChange={handlePinChange}
              className="absolute inset-0 opacity-0 cursor-text w-full z-10"
            />
            <div className="flex justify-between border-b-2 border-gray-300 pb-3 md:pb-4">
              {[1, 2, 3, 4, 5, 6].map((index) => (
                <div 
                  key={index} 
                  className={`w-3.5 h-3.5 md:w-4 md:h-4 rounded-full ${
                    pin.length >= index ? 'bg-blue-900' : 'bg-gray-300'
                  } transition-colors`}
                />
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PinVerification;