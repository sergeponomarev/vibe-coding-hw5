import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { useFavorites } from '../context/FavoritesContext';

type ProductCardProps = {
  product: Product;
};

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { toggleFavorite, isFavorite } = useFavorites();
  const favorite = isFavorite(product.id);

  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow flex flex-col h-full relative">
      <button
        onClick={() => toggleFavorite(product)}
        className={`absolute top-3 right-3 p-2 rounded-full transition-colors ${
          favorite ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-400 hover:text-red-500'
        }`}
        aria-label={favorite ? 'Удалить из избранного' : 'Добавить в избранное'}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
        </svg>
      </button>

      <Link to={`/product/${product.id}`} className="flex-grow block group">
        <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {product.title}
        </h3>
        <p className="text-sm text-gray-500 mb-4 capitalize">{product.category}</p>
      </Link>
      
      <div className="mt-auto flex justify-between items-center">
        <p className="text-xl font-semibold text-gray-900">{product.price}</p>
        <Link to={`/product/${product.id}`} className="text-sm text-blue-600 hover:text-blue-800 font-medium">
          Подробнее →
        </Link>
      </div>
    </div>
  );
};