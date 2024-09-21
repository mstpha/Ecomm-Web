import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Nav from './app/Nav';
import ProductDetail from './app/ProductDetail';
import Shop from './app/Shop';
import Welcome from './app/Welcome';
import productsData from './products.json';
import toast from 'react-hot-toast';
import { Toaster } from 'react-hot-toast';
import Footer from './Footer';
import { Analytics } from '@vercel/analytics/react';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState([]);

  const addToCart = (product, quantity) => {
    toast.success("Produit ajouté avec succès.");
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        );
      }
      return [...prevItems, { ...product, quantity: quantity }];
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

  const clearCartItems = () => {
    setCartItems([]);
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Toaster />

        <Nav 
          setSearchTerm={setSearchTerm} 
          cartItems={cartItems} 
          updateCartItem={updateCartItem} 
          removeCartItem={removeCartItem} 
          clearCartItems={clearCartItems}
        />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/welcome" element={<Welcome />} />
            <Route 
              path="/shop" 
              element={<Shop searchTerm={searchTerm} setSearchTerm={setSearchTerm} products={products} />} 
            />
            <Route 
              path="/shop/:gender/:category" 
              element={<Shop searchTerm={searchTerm} setSearchTerm={setSearchTerm} products={products} />} 
            />
            <Route 
              path="/product/:id" 
              element={<ProductDetail addToCart={addToCart} products={products} />} 
            />
          </Routes>
        </main>

        <Footer />
        <Analytics />

      </div>
    </Router>
  );
}

export default App;