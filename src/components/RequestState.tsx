import React from 'react';

type RequestStateProps = {
  isLoading: boolean;
  error: string | null;
  isEmpty: boolean;
};

export const RequestState: React.FC<RequestStateProps> = ({ isLoading, error, isEmpty }) => {
  if (isLoading) {
    return <p className="text-center text-gray-600 text-lg py-8">Загрузка товаров…</p>;
  }
  if (error) {
    return <p className="text-center text-red-600 text-lg py-8">Не удалось загрузить товары</p>;
  }
  if (isEmpty) {
    return <p className="text-center text-gray-600 text-lg py-8">Ничего не найдено</p>;
  }
  return null;
};