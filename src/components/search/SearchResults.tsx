import * as React from 'react';
import { ProductGrid } from '../product/ProductGrid';
import { Product } from '../../types';
import { useTranslation } from 'react-i18next';

interface SearchResultsProps {
  products: Product[];
  query: string;
  isLoading: boolean;
}

export const SearchResults: React.FC<SearchResultsProps> = ({ products, query, isLoading }) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-6 w-full animate-fadeIn">
      {/* Title info */}
      {!isLoading && (
        <div className="text-xs font-semibold text-slate-400 p-3 bg-slate-50 dark:bg-white/[0.01] border border-slate-100 dark:border-white/5 rounded">
          {products.length === 0 ? (
            <span>No accessories match the query "{query}"</span>
          ) : (
            <span>Found {products.length} matching accessories for "{query}"</span>
          )}
        </div>
      )}

      {/* Grid listing */}
      <ProductGrid products={products} isLoading={isLoading} />
    </div>
  );
};
