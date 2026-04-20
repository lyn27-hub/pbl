import React from 'react';
import { Home, List, ShoppingCart, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="fixed bottom-4 left-4 right-4 max-w-[430px] mx-auto z-[999] pointer-events-auto">
      <div className="bg-[#1e3a8a] rounded-2xl shadow-[0_8px_24px_rgba(30,58,138,0.4)] py-3 px-2 flex justify-around items-center">
        
        <button 
          onClick={() => navigate('/')} 
          className="flex flex-col items-center gap-0.5 p-2 rounded-xl transition-colors hover:bg-white/10"
        >
          <Home className={`w-6 h-6 transition-colors ${location.pathname === '/' ? 'text-yellow-400' : 'text-white/70'}`} />
        </button>

        {/* Tombol My Purchase (Diperbarui) */}
        <button 
          onClick={() => navigate('/mypurchase')}
          className="flex flex-col items-center gap-0.5 p-2 rounded-xl transition-colors hover:bg-white/10"
        >
          <List className={`w-6 h-6 transition-colors ${location.pathname === '/mypurchase' ? 'text-yellow-400' : 'text-white/70'}`} />
        </button>

        <button 
          onClick={() => navigate('/cart')}
          className="flex flex-col items-center gap-0.5 p-2 rounded-xl transition-colors hover:bg-white/10"
        >
          <ShoppingCart className={`w-6 h-6 transition-colors ${location.pathname === '/cart' ? 'text-yellow-400' : 'text-white/70'}`} />
        </button>

        <button 
          onClick={() => navigate('/myaccount')} // Tambahkan navigasi ini
          className="flex flex-col items-center gap-0.5 p-2 rounded-xl transition-colors hover:bg-white/10"
        >
          <User 
            // Warnanya jadi kuning kalau lagi di /myaccount
            className={`w-6 h-6 transition-colors ${location.pathname === '/myaccount' ? 'text-yellow-400' : 'text-white/70'}`} 
          />
        </button>

      </div>
    </div>
  );
};

export default BottomNav;