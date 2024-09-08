import React from 'react';
import { useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
const ProductDetail = ({ addToCart, products }) => {
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState('');

  const product = products.find(p => p.id === parseInt(id));

  const nextImage = () => {
    setSlideDirection('slide-left');
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % product.imageCount);
  };

  const prevImage = () => {
    setSlideDirection('slide-right');
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + product.imageCount) % product.imageCount);
  };

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="relative w-full md:w-1/2 overflow-hidden">
          <img 
            src={`/${product.folder}/${currentImageIndex + 1}.jpg`} 
            alt={product.name} 
            className={`w-full h-auto transition-transform duration-300 ${slideDirection}`}
            onAnimationEnd={() => setSlideDirection('')}
          />
          <button onClick={prevImage} className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2">
            <ChevronLeft size={24} />
          </button>
          <button onClick={nextImage} className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2">
            <ChevronRight size={24} />
          </button>
        </div>
        <div className="w-full md:w-1/2 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[#4A3C31] mb-4">{product.name}</h1>
            <p className="text-2xl font-bold text-[#1A9D8F] mb-4">{product.price}</p>
            <p className="text-lg text-[#4A3C31] mb-4">{product.description}</p>
          </div>
          
          <button
            onClick={() => addToCart(product)}
            className="w-full bg-[#1A9D8F] text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline hover:bg-[#157A6E] mt-auto"
          >
            Acheter
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;