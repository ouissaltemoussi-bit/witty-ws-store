
import React, { useState } from 'react';
import { PlusCircle, Search } from 'lucide-react';
import { Product } from '../types';
import { CATEGORIES } from '../constants';

interface ProductListProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

const ProductList: React.FC<ProductListProps> = ({ products, onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="space-y-8">
      {/* شريط التصنيفات (المتاجر) */}
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4">
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`flex flex-col items-center min-w-[100px] p-4 rounded-2xl transition-all border ${
              selectedCategory === cat.id 
                ? 'bg-purple-600 border-purple-600 text-white shadow-lg scale-105' 
                : 'bg-white border-purple-50 text-purple-900 hover:border-purple-200 hover:bg-purple-50'
            }`}
          >
            <span className="text-2xl mb-1">{cat.icon}</span>
            <span className="text-xs font-bold whitespace-nowrap">{cat.name}</span>
          </button>
        ))}
      </div>

      {/* عرض الأقسام بشكل تفصيلي إذا كان "الكل" مختار */}
      {selectedCategory === 'all' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CATEGORIES.filter(c => c.id !== 'all').map(cat => (
            <div 
              key={cat.id} 
              onClick={() => setSelectedCategory(cat.id)}
              className="bg-purple-50 p-4 rounded-2xl border border-purple-100 flex items-center gap-4 cursor-pointer hover:bg-purple-100 transition-colors group"
            >
              <span className="text-3xl bg-white p-3 rounded-xl shadow-sm group-hover:scale-110 transition-transform">{cat.icon}</span>
              <div>
                <h4 className="font-bold text-purple-950">{cat.name}</h4>
                <p className="text-xs text-purple-400">{cat.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* شبكة المنتجات */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-purple-50 hover:shadow-lg transition-all hover:-translate-y-1 animate-fadeIn">
              <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-purple-950">{product.name}</h3>
                  <span className="bg-purple-50 text-purple-700 px-2 py-1 rounded text-[10px] font-bold">
                    {CATEGORIES.find(c => c.id === product.category)?.name}
                  </span>
                </div>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2 h-10">{product.description}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xl font-bold text-fuchsia-600">{product.price} دج</span>
                  <button 
                    onClick={() => onAddToCart(product)}
                    className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-xl hover:bg-purple-700 transition-colors shadow-sm active:scale-95"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span className="text-sm font-bold">إضافة</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center bg-white rounded-3xl border border-dashed border-purple-100">
            <Search className="w-12 h-12 text-purple-100 mx-auto mb-2" />
            <p className="text-purple-300 font-bold">لا توجد منتجات في هذا القسم حالياً</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductList;
