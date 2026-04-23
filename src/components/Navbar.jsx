import React, { useState } from 'react';
import { Search, ShoppingCart, Home as HomeIcon, List, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [keyword, setKeyword] = useState('');

  const handleSearch = (e) => {
    if (e.key === 'Enter' && keyword.trim() !== '') {
      navigate(`/search?q=${encodeURIComponent(keyword)}`);
    }
  };

  return (
    <div className="sticky top-0 z-40 bg-white shadow-sm w-full">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        
        {/* LOGO (Hanya muncul di Layar Besar/Laptop) */}
        <div onClick={() => navigate('/')} className="hidden md:block text-2xl font-bold text-blue-900 cursor-pointer tracking-wider">
          STOREFRONT.
        </div>

        {/* Kotak Pencarian */}
        <div className="flex-1 max-w-2xl bg-gray-100 rounded-full px-4 py-2.5 flex items-center gap-2.5 border border-gray-200 focus-within:ring-1 focus-within:ring-blue-400 transition-all">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Cari produk kecantikan..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={handleSearch}
            className="bg-transparent text-sm w-full focus:outline-none placeholder-gray-400 text-gray-700"
          />
        </div>

        {/* MENU LINK DESKTOP (Disembunyikan di HP) */}
        <div className="hidden md:flex items-center gap-6 mr-2">
          <button onClick={() => navigate('/')} className={`flex items-center gap-1.5 font-medium transition-colors ${location.pathname === '/' ? 'text-blue-900' : 'text-gray-500 hover:text-blue-900'}`}>
            <HomeIcon className="w-5 h-5" /> Home
          </button>
          <button onClick={() => navigate('/mypurchase')} className={`flex items-center gap-1.5 font-medium transition-colors ${location.pathname === '/mypurchase' ? 'text-blue-900' : 'text-gray-500 hover:text-blue-900'}`}>
            <List className="w-5 h-5" /> Orders
          </button>
          <button onClick={() => navigate('/myaccount')} className={`flex items-center gap-1.5 font-medium transition-colors ${location.pathname.includes('/myaccount') ? 'text-blue-900' : 'text-gray-500 hover:text-blue-900'}`}>
            <User className="w-5 h-5" /> Account
          </button>
        </div>

        {/* Ikon Keranjang (Muncul di semua ukuran layar) */}
        <div 
          onClick={() => navigate('/cart')}
          className="relative p-2 bg-gray-50 hover:bg-gray-100 transition-colors rounded-full cursor-pointer flex-shrink-0"
        >
          <ShoppingCart className="w-5 h-5 text-gray-700" />
          <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border-2 border-white">2</span>
        </div>

      </div>
    </div>
  );
};

export default Navbar;