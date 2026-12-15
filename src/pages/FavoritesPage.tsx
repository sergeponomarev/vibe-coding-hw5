import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { ProductList } from '../components/ProductList';

export const FavoritesPage: React.FC = () => {
  const { favorites } = useFavorites();

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Избранное</h2>
      
      {favorites.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg mb-4">Список избранного пуст</p>
          <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium">
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <ProductList products={favorites} />
      )}
    </div>
  );
};