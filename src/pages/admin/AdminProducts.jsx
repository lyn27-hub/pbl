import React from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';

// Auto scan gambar (sama seperti mobile)
const images = import.meta.glob('../../assets/*.{png,jpg,jpeg,webp,svg}', { eager: true, as: 'url' });
const getImg = (filename) => {
  const path = `../../assets/${filename}`;
  return images[path] ? images[path] : ''; 
};

const formatRupiah = (price) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);

const AdminProducts = () => {
  // Dummy Data sesuai mobile app
  const products = [
    { id: 1, title: '[Ready Stock] Glad2Glow Retinol Moisturizer Peach', price: 57000, stock: 45, image: 'h1.png' },
    { id: 2, title: 'Laguna Bronzer and After Glow Foundation', price: 243309, stock: 12, image: 'h2.png' },
    { id: 3, title: 'SKIN1004 Centella Travel Kit, Korean Skin Care', price: 373230, stock: 8, image: 'h3.png' },
    { id: 4, title: 'Barber Daily Face Cream Moisturizer', price: 61349, stock: 0, image: 'h4.png' },
  ];

  return (
    <div className="space-y-6">
      
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Products</h1>
        <button className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-800 flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                <th className="p-4 font-medium w-16">Image</th>
                <th className="p-4 font-medium">Product Name</th>
                <th className="p-4 font-medium">Price</th>
                <th className="p-4 font-medium">Stock</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                      <img src={getImg(product.image)} alt={product.title} className="w-full h-full object-contain p-1" />
                    </div>
                  </td>
                  <td className="p-4 text-sm font-medium text-gray-900 max-w-xs truncate">{product.title}</td>
                  <td className="p-4 text-sm text-gray-700">{formatRupiah(product.price)}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded transition"><Edit className="w-4 h-4" /></button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded transition"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default AdminProducts;