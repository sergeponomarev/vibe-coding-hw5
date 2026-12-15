import React, { useState } from 'react';

type SearchFormProps = {
  onSearch: (query: string) => void;
};

export const SearchForm: React.FC<SearchFormProps> = ({ onSearch }) => {
  const [inputValue, setInputValue] = useState<string>('');
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();

    if (trimmed.length === 1) {
      setFormError('Введите минимум 2 символа');
      return;
    }

    // Если запрос пустой — очищаем ошибку и передаём пустую строку,
    // что приведёт к отображению всех товаров
    setFormError(null);
    onSearch(trimmed);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 flex flex-col gap-3 max-w-md mx-auto">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value);
          if (formError) {
            setFormError(null);
          }
        }}
        placeholder="Поиск по названию..."
        className="w-full border border-gray-300 rounded-md px-4 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
      {formError && (
        <span className="text-red-600 text-sm mt-1">{formError}</span>
      )}
      <button
        type="submit"
        className="w-full bg-blue-600 text-white font-medium py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
      >
        Найти
      </button>
    </form>
  );
};