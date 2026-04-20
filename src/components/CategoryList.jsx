import React from 'react';

// 1. Scan folder assets khusus untuk gambar kategori
const assets = import.meta.glob('../assets/*.{png,jpg,jpeg}', { eager: true, as: 'url' });
const getCatImg = (filename) => assets[`../assets/${filename}`];

// 2. Data Kategori (Sesuaikan nama file nanti)
// Aku kasih nama file 'cat-face.png', dst. Kamu nanti taruh gambar di assets dengan nama ini.
const categories = [
  { id: 1, name: 'Face', file: 'c1.png' },
  { id: 2, name: 'Eyes', file: 'c2.png' },
  { id: 3, name: 'Lips', file: 'c3.png' },
  { id: 4, name: 'Skin', file: 'c4.png' },
  { id: 5, name: 'Body', file: 'c5.png' },
];

const CategoryList = () => {
  const handleCategoryClick = (category) => {
    console.log('Kategori diklik:', category.name);
  };

  return (
    <div className="bg-white py-5 mb-2">
      {/* Judul Kategori */}
      <div className="px-6 mb-4">
        <h2 className="text-lg font-bold text-gray-900">Categories</h2>
      </div>

      {/* Scroll Container */}
      <div className="flex overflow-x-auto px-6 gap-8 no-scrollbar">
        {categories.map((cat) => (
          <div key={cat.id} className="flex flex-col items-center min-w-[70px] gap-3">
            {/* Tempat Gambar (Kosong dulu sampai kamu taruh file-nya) */}
            <div className="w-16 h-16 flex items-center justify-center">
              <img 
                src={getCatImg(cat.file)} 
                alt={cat.name} 
                className="w-full h-full object-contain"
                // Fallback kalau gambar belum ada:
                onError={(e) => { e.target.style.opacity = 0; }}
              />
            </div>
            
            {/* Nama Kategori */}
            <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
              {cat.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryList;