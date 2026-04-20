import React from 'react';
import { Star } from 'lucide-react';

const ProductCard = ({ image, title, price, rating, reviews, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 flex flex-col cursor-pointer active:scale-[0.98] transition-transform"
    >
      <div className="w-full aspect-square bg-gray-50 relative">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-contain p-3" 
          loading="lazy"
        />
      </div>

      <div className="p-2.5 flex flex-col gap-1">
        <h3 className="text-xs font-medium text-gray-700 line-clamp-2 leading-tight">
          {title}
        </h3>
        <p className="text-sm font-bold text-gray-900">{price}</p>
        
        <div className="flex items-center gap-1">
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          <span className="text-[10px] text-gray-500">{rating} ({reviews})</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;