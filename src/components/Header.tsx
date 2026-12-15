import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

export const Header: React.FC = () => {
  const location = useLocation();
  const { favorites } = useFavorites();
  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white shadow-sm mb-8">
      <div className="container mx-auto px-4 py-4 max-w-5xl flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Магазин</h1>
        <nav className="flex gap-6">
          <Link
            to="/"
            className={`font-medium transition-colors ${
              isActive('/') ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
            }`}
          >
            Каталог
          </Link>
          <Link
            to="/favorites"
            className={`font-medium transition-colors flex items-center gap-2 ${
              isActive('/favorites') ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
            }`}
          >
            Избранное
            {favorites.length > 0 && (
              <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {favorites.length}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
};