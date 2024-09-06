import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Shop = ({ searchTerm, setSearchTerm }) => {
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const search = params.get('search');
    if (search) {
      setSearchTerm(search);
    }
  }, [location, setSearchTerm]);

  const items = [
    { 
      id: 1, 
      name: 'Generic Collier homme - argent - chaine hip hop - strass - iced',
      description: 'This stunning hip hop chain features a sleek silver design adorned with dazzling strass stones.',
      price: '49.99DT',
      folder: 'JCH',
      imageCount: 5
    },
    {
      id: 2,
      name: "Boucle D'oreilles - Sans perçage - Noir - Inoxydable",
      description: "Élégantes boucles d'oreilles sans perçage, en acier inoxydable noir.",
      price: '29.99DT',
      folder: 'BDN',
      imageCount: 3
    }
  ];

  const filteredItems = items.filter(item => {
    return item.name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-[#4A3C31] mb-6">Shop</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {filteredItems.map((item) => (
          <Link to={`/product/${item.id}`} key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="h-48 flex items-center justify-center overflow-hidden">
              <img src={`/${item.folder}/1.jpg`} alt={item.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-[#4A3C31] mb-2">{item.name}</h3>
              <p className="text-sm text-[#4A3C31] mb-2">{item.description}</p>
              <p className="text-[#1A9D8F] font-bold">{item.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Shop;