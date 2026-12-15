import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Product } from '../types';
import { useFavorites } from '../context/FavoritesContext';

export const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toggleFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoading(true);
     //   const response = await fetch(`https://dummyjson.com/products/${id}`);
     //   console.log('🔍 Запрос товара с ID:', id);
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
     //   console.log('📡 Статус ответа:', response.status); // Отладка
        if (!response.ok) throw new Error('Не удалось загрузить товар');
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError('Не удалось загрузить товар');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (isLoading) return <p className="text-center py-8 text-gray-600">Загрузка товара…</p>;
  if (error || !product) return <p className="text-center py-8 text-red-600">{error || 'Товар не найден'}</p>;

  const favorite = isFavorite(product.id);

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <Link to="/" className="text-blue-600 hover:text-blue-800 mb-6 inline-block">← Назад в каталог</Link>
      
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>
          <button
            onClick={() => toggleFavorite(product)}
            className={`p-2 rounded-full transition-colors ${
              favorite ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-400 hover:text-red-500'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
        
        <p className="text-lg text-gray-600 mb-4 capitalize">Категория: {product.category}</p>
        <p className="text-3xl font-bold text-gray-900 mb-6">{product.price}</p>
        
        <div className="border-t pt-4">
          <p className="text-gray-700">ID товара: {product.id}</p>
        </div>
      </div>
    </div>
  );
};