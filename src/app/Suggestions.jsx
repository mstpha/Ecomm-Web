import React from 'react';
import { ShoppingCart } from 'lucide-react';
import ShopItemsug from './ShopItemsug';

const Suggestions = ({ suggestions }) => {
  const truncateDescription = (description, maxLength = 60) => {
    if (description.length <= maxLength) return description;
    return description.slice(0, maxLength).trim() + '...';
  };
  return (
    <div className="mt-12">
      <div className="flex items-center justify-center mb-6">
        <ShoppingCart className="text-[#1A9D8F] mr-2" size={24} />
        <h2 className="text-2xl font-bold text-[#4A3C31]">Plus de suggestions</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {suggestions.map((item) => (
          <ShopItemsug key={item.id} item={item} truncateDescription={truncateDescription} />
        ))}
      </div>
    </div>
  );
};

export default Suggestions;