import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import productsData from './../products.json';

const Shop = ({ searchTerm, setSearchTerm }) => {
  const location = useLocation();
  const [items, setItems] = useState([]);
  const [sortedItems, setSortedItems] = useState([]);
  const [sortOrder, setSortOrder] = useState('none');
  const [bracelets, setBracelets] = useState([]);
  const [colliers, setColliers] = useState([]);
  const [boucles, setBoucles] = useState([]);
  const [casquette, setCasquettes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const search = params.get('search');
    if (search) {
      setSearchTerm(search);
    }
  }, [location, setSearchTerm]);

  useEffect(() => {
    const it = productsData.products;
    setItems(it);
    setBracelets(it.filter(item => item.category === "bracelet"));
    setBoucles(it.filter(item => item.category === "boucle"));
    setColliers(it.filter(item => item.category === "collier"));
    setCasquettes(it.filter(item => item.category === "casquette"));
    setSortedItems(it);
  }, []);

  useEffect(() => {
    let filtered = items;
    if (searchTerm) {
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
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
    let filtered = items;
    if (searchTerm) {
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setSortedItems(filtered);
    setSelectedCategory('');
    setSortOrder('none');
  };

  const handleCategoryChange = (e) => {
    const category = e.target.value;
    setSelectedCategory(category);
    switch (category) {
      case 'bracelet':
        setSortedItems(bracelets);
        break;
      case 'collier':
        setSortedItems(colliers);
        break;
      case 'boucle':
        setSortedItems(boucles);
        break;      
      case 'casquette':
        setSortedItems(casquette);
        break;
      default:
        setSortedItems(items);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-[#4A3C31] mb-6">Shop</h2>
      <div className="mb-4 flex flex-wrap gap-4 items-center">
        <div className="inline-flex rounded-md shadow-sm" role="group">
          <button 
            onClick={() => sortByPrice('asc')} 
            className={`px-4 py-2 text-sm font-medium border border-[#1A9D8F] rounded-l-lg 
              text-white bg-[#1A9D8F] 
              hover:bg-white hover:text-[#1A9D8F] 
              focus:outline-none focus:ring-2 focus:ring-[#1A9D8F] 
              focus:text-white focus:text-[#1A9D8F] focus:bg-white 
              focus:z-10 transition-colors duration-300
              ${sortOrder === 'asc' ? '' : 'focus:text-[#1A9D8F] focus:bg-white'}`}
          >
            Low to High
          </button>
          <button 
            onClick={() => sortByPrice('desc')} 
            className={`px-4 py-2 text-sm font-medium border-t border-b border-[#1A9D8F] 
              text-white bg-[#1A9D8F] 
              hover:bg-white hover:text-[#1A9D8F] 
              focus:outline-none focus:ring-2 focus:ring-[#1A9D8F] 
              focus:text-white focus:text-[#1A9D8F] focus:bg-white 
              focus:z-10 transition-colors duration-300
              ${sortOrder === 'desc' ? '' : 'focus:text-[#1A9D8F] focus:bg-white'}`}
          >
            High to Low
          </button>
          <button 
            onClick={resetOrder} 
            className={`px-4 py-2 text-sm font-medium border border-[#1A9D8F] rounded-r-md 
              text-white bg-[#1A9D8F] 
              hover:bg-white hover:text-[#1A9D8F] 
              focus:outline-none focus:ring-2 focus:ring-[#1A9D8F] 
              focus:text-white focus:text-[#1A9D8F] focus:bg-white 
              focus:z-10 transition-colors duration-300
              ${sortOrder === 'none' ? '' : 'focus:text-[#1A9D8F] focus:bg-white'}`}
          >
            Reset
          </button>
        </div>
        <select
          value={selectedCategory}
          onChange={handleCategoryChange}
          className="block w-full sm:w-auto px-4 py-2 text-sm font-medium text-[#4A3C31] bg-white border border-[#1A9D8F] rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[#1A9D8F] focus:border-[#1A9D8F]"
        >
          <option value="">Tous les produits</option>
          <option value="bracelet">Bracelet</option>
          <option value="collier">Collier</option>
          <option value="boucle">Boucle d'oreille</option>
          <option value="casquette">Casquette</option>
        </select>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {sortedItems.map((item) => (
          <Link to={`/product/${item.id}`} key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
            <div className="h-48 flex items-center justify-center overflow-hidden">
              <img src={`/${item.folder}/1.webp`} alt={item.name} className="w-full h-full object-cover" />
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