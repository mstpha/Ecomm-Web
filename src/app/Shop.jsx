import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import productsData from './../products.json';

const Shop = ({ searchTerm, setSearchTerm }) => {
  const location = useLocation();
  const [items, setItems] = useState([]);
  const [sortedItems, setSortedItems] = useState([]);
  const [sortOrder, setSortOrder] = useState('none');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const search = params.get('search');
    if (search) {
      setSearchTerm(search);
    }
  }, [location, setSearchTerm]);

  useEffect(() => {
    setItems(productsData.products);
  }, []);

  useEffect(() => {
    const filtered = items.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setSortedItems(filtered);
    setSortOrder('none');
  }, [items, searchTerm]);

  const truncateDescription = (description, maxLength = 60) => {
    if (description.length <= maxLength) return description;
    return description.slice(0, maxLength).trim() + '...';
  };

  const sortByPrice = (order) => {
    setSortedItems(prevItems => {
      const sorted = [...prevItems].sort((a, b) => {
        const priceA = a.discount ? parseFloat(a.discount) : parseFloat(a.price);
        const priceB = b.discount ? parseFloat(b.discount) : parseFloat(b.price);
        return order === 'asc' ? priceA - priceB : priceB - priceA;
      });
      return sorted;
    });
    setSortOrder(order);
  };

  const resetOrder = () => {
    setSortedItems(items.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    ));
    setSortOrder('none');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-[#4A3C31] mb-6">Shop</h2>
      <div className="mb-4 space-x-2">
        <button 
          onClick={() => sortByPrice('asc')} 
          className={`bg-[#1A9D8F] text-white font-bold py-2 px-4 rounded hover:bg-[#157A6E] ${sortOrder === 'asc' ? 'ring-2 ring-offset-2 ring-[#1A9D8F]' : ''}`}
        >
          Sort by Price: Low to High
        </button>
        <button 
          onClick={() => sortByPrice('desc')} 
          className={`bg-[#1A9D8F] text-white font-bold py-2 px-4 rounded hover:bg-[#157A6E] ${sortOrder === 'desc' ? 'ring-2 ring-offset-2 ring-[#1A9D8F]' : ''}`}
        >
          Sort by Price: High to Low
        </button>
        <button 
          onClick={resetOrder} 
          className={`bg-[#4A3C31] text-white font-bold py-2 px-4 rounded hover:bg-[#3A2C21] ${sortOrder === 'none' ? 'ring-2 ring-offset-2 ring-[#4A3C31]' : ''}`}
        >
          Reset Order
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {sortedItems.map((item) => (
          <Link to={`/product/${item.id}`} key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
            <div className="h-48 flex items-center justify-center overflow-hidden">
              <img src={`/${item.folder}/1.jpg`} alt={item.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-4 flex flex-col flex-grow">
              <h3 className="text-lg font-semibold text-[#4A3C31] mb-2 line-clamp-2">{item.name}</h3>
              <p className="text-sm text-[#4A3C31] mb-2 flex-grow line-clamp-2">{truncateDescription(item.description)}</p>
              <p className="text-[#1A9D8F] font-bold mt-auto">
                {item.discount ? item.discount : item.price}
                <span className='line-through ml-1 text-[0.8em]'>{item.discount ? item.price : null}</span>
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Shop;