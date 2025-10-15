
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
      <Link to={`/product/${product.id}`} className="block">
        <img className="w-full h-56 object-cover" src={product.image} alt={product.name} />
      </Link>
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white truncate">{product.name}</h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm h-10 overflow-hidden">{product.description}</p>
        <div className="flex justify-between items-center mt-4">
          <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">${product.price.toFixed(2)}</span>
          <Link to={`/product/${product.id}`} className="px-4 py-2 bg-primary-500 text-white text-sm font-semibold rounded-md hover:bg-primary-600 transition-colors">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
