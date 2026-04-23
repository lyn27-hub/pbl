import React from 'react';
import Navbar from '../components/Navbar';
import CategoryList from '../components/CategoryList';
import ProductCard from '../components/ProductCard';
import BottomNav from '../components/BottomNav';
import { useNavigate } from 'react-router-dom';

// Auto scan gambar di assets
const images = import.meta.glob('../assets/*.{png,jpg,jpeg,webp,svg}', { eager: true, as: 'url' });
const getImg = (filename) => {
  const path = `../assets/${filename}`;
  return images[path] ? images[path] : ''; 
};

const products = [
  { id: 1, title: '[Ready Stock] Glad2Glow Retinol Moisturizer Peach', price: 'Rp57.000', rating: 3.0, reviews: 120, image: 'h1.png' },
  { id: 2, title: 'Laguna Bronzer and After Glow Foundation', price: 'Rp243.309', rating: 4.5, reviews: 120, image: 'h2.png' },
  { id: 3, title: 'Laneige Physical Sunscreen SPF 50+', price: 'Rp30.200', rating: 4.8, reviews: 540, image: 'h3.png' },
  { id: 4, title: 'Barber Daily Face Cream Moisturizer', price: 'Rp61.349', rating: 4.2, reviews: 890, image: 'h4.png' },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    // md:pb-0 agar jarak bawah (bekas bottom nav) hilang saat di laptop
    <div className="min-h-screen bg-gray-50 w-full relative pb-24 md:pb-0">
      
      <Navbar />

      {/* max-w-7xl agar di monitor ultra-wide kontennya tidak melar berlebihan */}
      <div className="w-full max-w-7xl mx-auto">
        
        {/* Banner - Di laptop tingginya ditambah dan ujungnya membulat */}
        <div className="w-full h-44 md:h-80 overflow-hidden cursor-pointer md:mt-6 md:px-8">
            <img 
              src={getImg('b1.png')} 
              className="w-full h-full object-cover object-center md:rounded-2xl shadow-sm"
              alt="Promo Banner"
            />
        </div>
          
        <div className="md:px-8 mt-4 md:mt-8">
          <CategoryList />
        </div>

        <div className="px-4 md:px-8 mt-4 md:mt-8 mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">For You</h2>
          
          {/* GRID RESPONSIF: 2 kolom (HP) -> 4 kolom (Tablet) -> 5 kolom (Laptop) */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-6">
            {products.map((product) => (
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
        </div>

      </div>

      <BottomNav />
    </div>
  );
};

export default Home;