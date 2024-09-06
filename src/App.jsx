

import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Nav from './app/Nav';
import ProductDetail from './app/ProductDetail';
import Shop from './app/Shop';
import Welcome from './app/Welcome';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const products = [
    { 
      id: 1, 
      name: 'Generic Collier homme - argent - chaine hip hop - strass - iced',
      description: 'This stunning hip hop chain features a sleek silver design adorned with dazzling strass stones. The iced-out look provides a luxurious and eye-catching appearance, perfect for making a statement. Crafted with attention to detail, this necklace is an ideal accessory for those who appreciate bold and stylish jewelry.',
      imageCount: 5,
      folder: 'JCH',
      price: '49.99 TND'
    },
    {
      id: 2,
      name: "Boucle D'oreilles - Sans perçage - Noir - Inoxydable",
      description: "Ces élégantes boucles d'oreilles sans perçage sont le parfait accessoire pour ceux qui recherchent style et confort. Fabriquées en acier inoxydable noir de haute qualité, elles offrent une apparence sophistiquée sans nécessiter de trous dans les oreilles. Leur design unique permet une fixation sûre et confortable, les rendant idéales pour une utilisation quotidienne ou pour des occasions spéciales.",
      imageCount: 3,
      folder:'BDN',
      price: '29.99 TND'
    }
  ];

  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const updateCartItem = (id, newQuantity) => {
    setCartItems(prevItems => 
      prevItems.map(item => 
        item.id === id ? { ...item, quantity: Math.max(0, newQuantity) } : item
      ).filter(item => item.quantity > 0)
    );
  };

  const removeCartItem = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  return (
    <Router>
      <Nav 
        setSearchTerm={setSearchTerm} 
        cartItems={cartItems} 
        updateCartItem={updateCartItem} 
        removeCartItem={removeCartItem} 
      />
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route 
          path="/shop" 
          element={<Shop searchTerm={searchTerm} setSearchTerm={setSearchTerm} />} 
        />
        <Route 
          path="/product/:id" 
          element={<ProductDetail addToCart={addToCart} products={products} />} 
        />
        <Route 
          path="/welcome"
          element={<Welcome/>}/>
      </Routes>
    </Router>
  );
}

export default App;