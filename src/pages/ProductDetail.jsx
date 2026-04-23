import React, { useState } from 'react';
import { ChevronLeft, Share, Star, ShieldCheck, RefreshCcw, ChevronRight, ChevronDown, ChevronUp, X, Link as LinkIcon } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';

const images = import.meta.glob('../assets/*.{png,jpg,jpeg,webp,svg}', { eager: true, as: 'url' });
const getImg = (filename) => images[`../assets/${filename}`] ? images[`../assets/${filename}`] : ''; 

const productDatabase = {
  1: { title: '[Ready Stock] Glad2Glow Retinol Moisturizer Peach', price: 'Rp57.000', rating: 3.0, reviews: 120, image: 'h1.png', descriptions: ['RETINOL MOISTURIZER - Pelembap wajah dengan kandungan retinol.', 'HOW TO USE - Aplikasikan pada wajah di malam hari.', 'SAFE FOR SKIN - Aman untuk kulit berjerawat.'] },
  2: { title: 'Laguna Bronzer and After Glow Foundation', price: 'Rp243.309', rating: 4.5, reviews: '1.2K', image: 'h2.png', descriptions: ['LAGUNA BRONZER - Bronzer ikonik untuk tampilan eksotis.', 'GLOW FOUNDATION - Hasil akhir yang bersinar.'] },
  3: { title: 'SKIN1004 Centella Travel Kit, Korean Skin Care Set', price: 'Rp373.230', rating: 4.6, reviews: '1.6K', image: 'h3.png', descriptions: ['CENTELLA TRAVEL KIT - Includes 5 mini-sized essentials.', 'SAFE & GENTLE - Dermatologically tested.'] },
  4: { title: 'Barber Daily Face Cream Moisturizer', price: 'Rp61.349', rating: 4.2, reviews: 890, image: 'h4.png', descriptions: ['DAILY FACE CREAM - Krim wajah harian.', 'NON-GREASY - Formula ringan dan cepat meresap.'] }
};

const ProductDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const product = productDatabase[id] || productDatabase[3];

  const [isDetailsOpen, setIsDetailsOpen] = useState(true);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://www.storefront.com/product/${id}`);
    setIsCopied(true); setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 w-full pb-24 md:pb-12 relative overflow-hidden">
      <div className="hidden md:block"><Navbar /></div>
      
      <header className="md:hidden sticky top-0 z-40 bg-white px-4 py-3 flex items-center justify-between border-b">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1"><ChevronLeft className="w-6 h-6 text-blue-900" /></button>
        <button onClick={() => setIsShareModalOpen(true)} className="p-1 -mr-1"><Share className="w-5 h-5 text-blue-900" /></button>
      </header>

      <main className="max-w-7xl mx-auto md:mt-8 md:px-8 flex flex-col md:flex-row gap-0 md:gap-8 bg-white md:bg-transparent md:p-0">
        
        <div className="w-full md:w-1/2 aspect-square bg-white flex items-center justify-center p-4 md:border md:rounded-2xl">
          <img src={getImg(product.image)} alt={product.title} className="w-full h-full object-contain" />
        </div>

        <div className="flex-1 p-4 md:bg-white md:rounded-2xl md:border md:p-8 flex flex-col">
          <h1 className="text-sm md:text-2xl font-bold text-gray-800 leading-snug mb-2 md:mb-4">{product.title}</h1>
          <div className="flex items-center gap-2 mb-4 md:mb-6">
            <span className="text-xs md:text-sm font-bold text-gray-700">{product.rating}</span>
            <div className="flex">{[1, 2, 3, 4, 5].map((s, i) => <Star key={i} className={`w-3 h-3 md:w-4 md:h-4 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />)}</div>
            <span className="text-xs md:text-sm text-blue-600 font-medium ml-1">({product.reviews})</span>
          </div>
          <p className="text-xl md:text-4xl font-bold text-blue-900 mb-6">{product.price}</p>

          <div className="flex flex-col gap-3 md:flex-row md:gap-6 mb-6">
            <div className="flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-blue-900" /><span className="text-xs md:text-sm">Damage Protection</span></div>
            <div className="flex items-center gap-2"><RefreshCcw className="w-5 h-5 text-blue-900" /><span className="text-xs md:text-sm">Returns up to 7 days</span></div>
          </div>

          <div className="border-t border-b py-4 md:border-0 md:py-0 mb-6 flex-1">
            <button onClick={() => setIsDetailsOpen(!isDetailsOpen)} className="w-full flex items-center justify-between font-bold text-gray-900 mb-4">
              Item details {isDetailsOpen ? <ChevronUp className="w-5 h-5 bg-gray-100 rounded-full" /> : <ChevronDown className="w-5 h-5 bg-gray-100 rounded-full" />}
            </button>
            {isDetailsOpen && (
              <ul className="text-xs md:text-sm text-gray-700 space-y-3 list-disc pl-4">
                {product.descriptions.map((desc, i) => <li key={i}>{desc}</li>)}
              </ul>
            )}
          </div>

          <div className="hidden md:flex gap-4 mt-auto pt-6 border-t">
            <button onClick={() => navigate('/cart')} className="flex-1 py-4 border-2 border-blue-900 text-blue-900 font-bold rounded-xl hover:bg-blue-50 transition">Add to Cart</button>
            <button onClick={() => navigate('/checkout')} className="flex-1 py-4 bg-blue-900 text-white font-bold rounded-xl hover:bg-blue-800 transition">Checkout Now</button>
          </div>
        </div>
      </main>

      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t p-4 z-40 flex gap-3 shadow-lg">
        <button onClick={() => navigate('/cart')} className="flex-1 py-3 border-2 border-[#1e3a8a] text-[#1e3a8a] font-bold rounded-lg">Add Cart</button>
        <button onClick={() => navigate('/checkout')} className="flex-1 py-3 bg-[#1e3a8a] text-white font-bold rounded-lg">Checkout</button>
      </div>

      {/* SHARE MODAL (Sama seperti asal) */}
      {isShareModalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-end justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setIsShareModalOpen(false)} />
          <div className="relative bg-white w-full max-w-md rounded-t-2xl p-6">
            <div className="flex justify-between items-center mb-6"><h3 className="font-bold">Share</h3><X onClick={() => setIsShareModalOpen(false)} className="w-5 h-5 cursor-pointer" /></div>
            <div className="flex items-center gap-2 border rounded-full p-1.5 bg-gray-50">
              <span className="text-xs text-gray-500 pl-3 flex-1 truncate">https://www.storefront.com/product/{id}</span>
              <button onClick={handleCopyLink} className="flex items-center gap-1.5 bg-gray-200 px-4 py-2 rounded-full text-xs font-bold"><LinkIcon className="w-3.5 h-3.5" />{isCopied ? 'Copied!' : 'Copy'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default ProductDetail;