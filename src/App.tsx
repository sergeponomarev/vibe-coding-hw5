import React, { useState, useEffect } from 'react';
import type { Product } from './types';
import { SearchForm } from './components/SearchForm';
import { ProductList } from './components/ProductList';
import { RequestState } from './components/RequestState';

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        const response = await fetch('https://dummyjson.com/products?limit=30');
        
        if (!response.ok) {
          throw new Error('HTTP error');
        }
        
        const data = await response.json();
        
        if (isMounted) {
          setProducts(data.products);
          setFilteredProducts(data.products);
        }
      } catch (err) {
        if (isMounted) {
          setError('Не удалось загрузить товары');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleSearch = (query: string) => {
    setHasSearched(true);
    const lowerQuery = query.toLowerCase();
    const filtered = products.filter((product) =>
      product.title.toLowerCase().includes(lowerQuery)
    );
    setFilteredProducts(filtered);
  };

  const isEmpty = hasSearched && filteredProducts.length === 0 && !isLoading && !error;

  return (
    <main className="container mx-auto px-4 py-8 max-w-5xl min-h-screen">
      <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">Каталог товаров</h1>
      
      <SearchForm onSearch={handleSearch} />
      
      <RequestState 
        isLoading={isLoading} 
        error={error} 
        isEmpty={isEmpty} 
      />
      
      {!isLoading && !error && filteredProducts.length > 0 && (
        <ProductList products={filteredProducts} />
      )}
    </main>
  );
}