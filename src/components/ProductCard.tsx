import React from 'react';
import type { Product } from '../types';

type ProductCardProps = {
  product: Product;
};

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
      <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2">{product.title}</h3>
      <p className="text-sm text-gray-500 mb-4 capitalize">{product.category}</p>
      <div className="mt-auto">
        <p className="text-xl font-semibold text-gray-900">{product.price}</p>
      </div>
    </div>
  );
};