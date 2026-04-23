import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Search as SearchIcon, ShoppingCart } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import Navbar from '../components/Navbar';

const images = import.meta.glob('../assets/*.{png,jpg,jpeg,webp,svg}', { eager: true, as: 'url' });
const getImg = (filename) => {
  const path = `../assets/${filename}`;
  return images[path] ? images[path] : ''; 
};

const allProducts = [
  { id: 1, title: '[Ready Stock] Glad2Glow Retinol Moisturizer Peach', price: 'Rp57.000', rating: 3.0, reviews: 120, image: 'h1.png' },
  { id: 2, title: 'Laguna Bronzer and After Glow Foundation', price: 'Rp243.309', rating: 4.5, reviews: 120, image: 'h2.png' },
  { id: 3, title: 'Laneige Physical Sunscreen SPF 50+', price: 'Rp30.200', rating: 4.8, reviews: 540, image: 'h3.png' },
  { id: 4, title: 'Barber Daily Face Cream Moisturizer', price: 'Rp61.349', rating: 4.2, reviews: 890, image: 'h4.png' },
];

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const queryFromUrl = searchParams.get('q') || '';
  const [searchQuery, setSearchQuery] = useState(queryFromUrl);

  useEffect(() => {
    setSearchQuery(queryFromUrl);
  }, [queryFromUrl]);

  const filteredProducts = useMemo(() => {
    return allProducts.filter(product => 
      product.title.toLowerCase().includes(queryFromUrl.toLowerCase())
    );
  }, [queryFromUrl]);

  const handleSearchSubmit = (e) => {
    if (e.key === 'Enter') {
      setSearchParams({ q: searchQuery });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 w-full pb-6">
      {/* NAVBAR UNTUK DESKTOP */}
      <div className="hidden md:block">
        <Navbar />
      </div>

      {/* HEADER PENCARIAN UNTUK MOBILE */}
      <header className="md:hidden sticky top-0 z-40 bg-white px-4 py-3 flex items-center gap-3 shadow-sm border-b border-gray-100">
        <button onClick={() => navigate('/')} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-blue-900" />
        </button>

        <div className="flex-1 bg-gray-100 rounded-lg px-3 py-2 flex items-center gap-2 border border-gray-200">
          <SearchIcon className="w-4 h-4 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearchSubmit}
            placeholder="Search products..."
            className="bg-transparent text-sm w-full focus:outline-none text-gray-800"
          />
        </div>

        <button onClick={() => navigate('/cart')} className="relative p-1">
          <ShoppingCart className="w-6 h-6 text-blue-900" />
          <span className="absolute -top-0.5 -right-0.5 bg-blue-100 text-blue-900 text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border border-white">2</span>
        </button>
      </header>

      {/* HASIL PENCARIAN */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 mt-4 md:mt-8">
        <h2 className="text-sm md:text-lg font-medium text-gray-500 mb-4 md:mb-6">
          Hasil pencarian untuk "{queryFromUrl}"
        </h2>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id}
                image={getImg(product.image)}
                title={product.title}
                price={product.price}
                rating={product.rating}
                reviews={product.reviews}
                onClick={() => navigate(`/product/${product.id}`)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-400">
            <p>Produk "{queryFromUrl}" tidak ditemukan.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Search;