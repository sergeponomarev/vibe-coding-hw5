import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <h1 className="text-6xl font-bold text-gray-300 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Страница не найдена</h2>
      <p className="text-gray-600 mb-8">Извините, запрашиваемый адрес не существует.</p>
      <Link 
        to="/" 
        className="inline-block bg-blue-600 text-white font-medium py-2 px-6 rounded-md hover:bg-blue-700 transition-colors"
      >
        Вернуться в каталог
      </Link>
    </div>
  );
};