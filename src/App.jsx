

import React, { useState,useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Nav from './app/Nav';
import ProductDetail from './app/ProductDetail';
import Shop from './app/Shop';
import Welcome from './app/Welcome';
import productsData from './products.json';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState([]);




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
  useEffect(() => {
    setProducts(productsData.products);
  }, []);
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