import React from 'react';
import { ShoppingCart } from 'lucide-react';

const Suggestions = ({ suggestions }) => {
  return (
    <div className="mt-12">
      <div className="flex items-center justify-center mb-6">
        <ShoppingCart className="text-[#1A9D8F] mr-2" size={24} />
        <h2 className="text-2xl font-bold text-[#4A3C31]">Plus de suggestions</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {suggestions.map((item) => (
          <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105">
            <img 
              src={`/${item.folder}/1.webp`} 
              alt={item.name} 
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-sm font-semibold text-[#4A3C31] mb-2 line-clamp-2">{item.name}</h3>
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-[#1A9D8F]">{item.price}</span>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Suggestions;