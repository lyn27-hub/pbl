import React, { useState } from 'react';
import { 
  ChevronLeft, Share, Star, ShieldCheck, RefreshCcw, 
  ChevronRight, ChevronDown, ChevronUp, X, Link as LinkIcon
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

// Auto scan gambar di assets
const images = import.meta.glob('../assets/*.{png,jpg,jpeg,webp,svg}', { eager: true, as: 'url' });
const getImg = (filename) => {
  const path = `../assets/${filename}`;
  return images[path] ? images[path] : ''; 
};

// 1. DUMMY DATABASE: Menyimpan detail "per benda"
const productDatabase = {
  1: {
    title: '[Ready Stock] Glad2Glow Retinol Moisturizer Peach',
    price: 'Rp57.000',
    rating: 3.0,
    reviews: 120,
    image: 'h1.png',
    descriptions: [
      'RETINOL MOISTURIZER - Pelembap wajah dengan kandungan retinol.',
      'HOW TO USE - Aplikasikan pada wajah dan leher secara merata di malam hari.',
      'SAFE FOR SKIN - Aman untuk kulit berjerawat dan meredakan kemerahan.'
    ]
  },
  2: {
    title: 'Laguna Bronzer and After Glow Foundation',
    price: 'Rp243.309',
    rating: 4.5,
    reviews: '1.2K',
    image: 'h2.png',
    descriptions: [
      'LAGUNA BRONZER - Bronzer ikonik untuk tampilan kulit eksotis.',
      'GLOW FOUNDATION - Memberikan hasil akhir yang bersinar dan natural.',
      'LONG LASTING - Tahan lama untuk menemani aktivitas harianmu tanpa luntur.'
    ]
  },
  3: {
    title: 'SKIN1004 Centella Travel Kit, Korean Skin Care Set',
    price: 'Rp373.230',
    rating: 4.6,
    reviews: '1.6K',
    image: 'h3.png',
    descriptions: [
      'CENTELLA TRAVEL KIT FOR ON-THE-GO CARE – This centella travel kit includes 5 mini-sized essentials in a compact centella skincare set.',
      'FULL CENTELLA SKINCARE ROUTINE SET – This Korean skincare kit offers a complete routine in one travel pouch.',
      'SAFE & GENTLE FOR ALL SKIN – SKIN1004 products are dermatologically tested and non-comedogenic.'
    ]
  },
  4: {
    title: 'Barber Daily Face Cream Moisturizer',
    price: 'Rp61.349',
    rating: 4.2,
    reviews: 890,
    image: 'h4.png',
    descriptions: [
      'DAILY FACE CREAM - Krim wajah harian khusus untuk tekstur kulit.',
      'HYDRATING - Melembapkan kulit yang kering setelah bercukur atau cuci muka.',
      'NON-GREASY - Formula ringan, cepat meresap, dan tidak lengket seharian.'
    ]
  }
};

const ProductDetail = () => {
  const navigate = useNavigate();
  
  // 2. TANGKAP ID DARI URL (misal: /product/2, maka id = 2)
  const { id } = useParams();
  
  // 3. CARI DATA PRODUK. Jika ID tidak ditemukan, gunakan ID 3 sebagai default/fallback.
  const product = productDatabase[id] || productDatabase[3];

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleCopyLink = () => {
    // Simulasi copy link yang sesuai dengan ID produk
    navigator.clipboard.writeText(`https://www.storefront.com/product/${id}`);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-100 max-w-[430px] mx-auto pb-24 relative overflow-hidden">
      
      {/* HEADER STICKY */}
      <header className="sticky top-0 z-40 bg-white px-4 py-3 flex items-center justify-between border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-blue-900" />
        </button>
        <button onClick={() => setIsShareModalOpen(true)} className="p-1 -mr-1">
          <Share className="w-5 h-5 text-blue-900" />
        </button>
      </header>

      {/* GAMBAR PRODUK (Dinamis) */}
      <div className="w-full bg-white aspect-square flex items-center justify-center p-4">
        <img 
          src={getImg(product.image)} 
          alt={product.title} 
          className="w-full h-full object-contain"
        />
      </div>

      {/* INFO PRODUK (Dinamis) */}
      <div className="bg-white p-4 mb-2">
        <h1 className="text-sm font-medium text-gray-800 leading-snug mb-2">
          {product.title}
        </h1>
        
        <div className="flex items-center gap-1 mb-2">
          <span className="text-xs font-bold text-gray-700">{product.rating}</span>
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star, i) => (
              <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
            ))}
          </div>
          <span className="text-xs text-blue-600 font-medium ml-1">({product.reviews})</span>
        </div>

        <p className="text-xl font-bold text-blue-900">{product.price}</p>
      </div>

      {/* PERKS */}
      <div className="bg-white px-4 py-3 mb-2 flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-blue-900" />
          <span className="text-xs font-medium text-gray-700">Damage Protection</span>
        </div>
        <div className="flex items-center gap-3">
          <RefreshCcw className="w-5 h-5 text-blue-900" />
          <span className="text-xs font-medium text-gray-700">Returns up to 7 days</span>
        </div>
      </div>

      {/* REVIEW & DETAILS */}
      <div className="bg-white mb-2">
        <button 
          onClick={() => navigate('/review')}
          className="w-full px-4 py-4 flex items-center justify-between border-b border-gray-100 active:bg-gray-50 transition-colors"
        >
          <span className="text-sm font-bold text-gray-900">Submit Your Review</span>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>

        <div className="border-b border-gray-100">
          <button 
            onClick={() => setIsDetailsOpen(!isDetailsOpen)}
            className="w-full px-4 py-4 flex items-center justify-between active:bg-gray-50 transition-colors"
          >
            <span className="text-sm font-bold text-gray-900">Item details</span>
            {isDetailsOpen ? (
              <ChevronUp className="w-5 h-5 text-gray-600 bg-gray-100 rounded-full p-0.5" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-600 bg-gray-100 rounded-full p-0.5" />
            )}
          </button>
          
          {/* DESKRIPSI (Dinamis dari array) */}
          {isDetailsOpen && (
            <div className="px-4 pb-4 pt-1">
              <ul className="text-xs text-gray-700 space-y-3 list-disc pl-4 marker:text-gray-400">
                {product.descriptions.map((desc, index) => {
                  // Memisahkan judul tebal dengan sisa teks (jika ada tanda "-")
                  const parts = desc.split(' - ');
                  return (
                    <li key={index}>
                      {parts.length > 1 ? (
                        <>
                          <span className="font-semibold">{parts[0]}</span> - {parts[1]}
                        </>
                      ) : (
                        desc
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* STICKY BOTTOM ACTION BAR */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-gray-100 p-4 z-40 flex gap-3 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
        <button 
          onClick={() => navigate('/cart')}
          className="flex-1 py-3 bg-white border-2 border-[#1e3a8a] text-[#1e3a8a] font-bold text-sm rounded-lg hover:bg-blue-50 active:scale-[0.98] transition-all"
        >
          Add Cart
        </button>
        <button 
          onClick={() => navigate('/cart')}
          className="flex-1 py-3 bg-[#1e3a8a] text-white font-bold text-sm rounded-lg hover:bg-blue-800 active:scale-[0.98] transition-all shadow-md"
        >
          Checkout
        </button>
      </div>

      {/* SHARE MODAL */}
      {isShareModalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-end justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setIsShareModalOpen(false)} />
          
          <div className="relative bg-white w-full max-w-[430px] rounded-t-2xl p-6 animate-slide-up">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-base font-bold text-gray-900">Share with your friends</h3>
              <button onClick={() => setIsShareModalOpen(false)} className="p-1">
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="flex items-center gap-2 border border-gray-300 rounded-full p-1.5 bg-gray-50">
              <span className="text-xs text-gray-500 pl-3 flex-1 truncate select-all">
                https://www.storefront.com/product/{id}
              </span>
              <button 
                onClick={handleCopyLink}
                className="flex items-center gap-1.5 bg-gray-200 text-gray-700 px-4 py-2 rounded-full text-xs font-bold hover:bg-gray-300 active:scale-95 transition-all"
              >
                <LinkIcon className="w-3.5 h-3.5" />
                {isCopied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ProductDetail;