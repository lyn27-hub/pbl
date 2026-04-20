import React, { useState } from 'react';
import { Search, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState('');

  const handleSearch = (e) => {
    // Jika user menekan tombol Enter
    if (e.key === 'Enter' && keyword.trim() !== '') {
      navigate(`/search?q=${encodeURIComponent(keyword)}`);
    }
  };

  return (
    <div className="sticky top-0 z-40 bg-white px-4 py-3 flex items-center gap-3 shadow-sm">
      <div className="flex-1 bg-gray-100 rounded-full px-4 py-2.5 flex items-center gap-2.5 border border-gray-200 focus-within:ring-1 focus-within:ring-blue-400">
        <Search className="w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Cari produk kecantikan..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onKeyDown={handleSearch} // Trigger pindah halaman saat Enter
          className="bg-transparent text-sm w-full focus:outline-none placeholder-gray-400 text-gray-700"
        />
      </div>
      <div 
        onClick={() => navigate('/cart')}
        className="relative p-2 bg-gray-50 rounded-full cursor-pointer"
      >
        <ShoppingCart className="w-5 h-5 text-gray-700" />
        <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border-2 border-white">2</span>
      </div>
    </div>
  );
};

export default Navbar;