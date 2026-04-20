import React from 'react';
import Navbar from '../components/Navbar';
import CategoryList from '../components/CategoryList';
import ProductCard from '../components/ProductCard';
import BottomNav from '../components/BottomNav';
// 1. Import useNavigate dari react-router-dom
import { useNavigate } from 'react-router-dom';

// Auto scan gambar di assets
const images = import.meta.glob('../assets/*.{png,jpg,jpeg,webp,svg}', { eager: true, as: 'url' });
const getImg = (filename) => images[`../assets/${filename}`];

const products = [
  {
    id: 1,
    title: '[Ready Stock] Glad2Glow Retinol Moisturizer Peach',
    price: 'Rp57.000',
    rating: 3.0,
    reviews: 120,
    image: getImg('h1.png'),
  },
  {
    id: 2,
    title: 'Laguna Bronzer and After Glow Foundation',
    price: 'Rp243.309',
    rating: 4.5,
    reviews: 120,
    image: getImg('h2.png'),
  },
  {
    id: 3,
    title: 'Laneige Physical Sunscreen SPF 50+',
    price: 'Rp30.200',
    rating: 4.8,
    reviews: 540,
    image: getImg('h3.png'),
  },
  {
    id: 4,
    title: 'Barber Daily Face Cream Moisturizer',
    price: 'Rp61.349',
    rating: 4.2,
    reviews: 890,
    image: getImg('h4.png'),
  },
];

const Home = () => {
  // 2. Inisialisasi navigate
  const navigate = useNavigate();
  
  // Handler klik produk
  const handleProductClick = (product) => {
    console.log('Produk diklik:', product.title);
    // 3. Aktifkan navigasi ke halaman detail produk berdasarkan ID
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 max-w-[430px] mx-auto relative pb-24">
      
      <Navbar />

      <div className="w-full">
        
        {/* Banner */}
        <div 
          onClick={() => console.log('Banner diklik')}
          className="w-full h-44 sm:h-56 overflow-hidden">
            <img 
              src={getImg('b1.png')} 
              className="w-full h-full object-cover object-center"
            />
        </div>
          
          <CategoryList />

          <div className="px-4">
            <div className="grid grid-cols-2 gap-3">
              {products.map((product) => (
                <ProductCard 
                  key={product.id}
                  image={product.image}
                  title={product.title}
                  price={product.price}
                  rating={product.rating}
                  reviews={product.reviews}
                  onClick={() => handleProductClick(product)}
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