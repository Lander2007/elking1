import * as React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { Product } from '../types';
import { ProductGrid } from '../components/product/ProductGrid';
import { useUIStore } from '../store/uiStore';
import { ChevronLeft, Search } from 'lucide-react';

export const SearchPage: React.FC = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const language = useUIStore((state) => state.language);
  const isRTL = language === 'ar';

  const searchQuery = React.useMemo(() => {
    const params = new URLSearchParams(location.search);
    return params.get('q') || '';
  }, [location.search]);

  // Fetch search results from MSW
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ['searchResultsPage', searchQuery],
    queryFn: async () => {
      if (!searchQuery.trim()) return [];
      const res = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`);
      if (!res.ok) throw new Error('Search request failed');
      return res.json();
    },
    enabled: searchQuery.trim().length > 0
  });

  return (
    <div className="pb-16 pt-24 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
      {/* Breadcrumb link */}
      <div className="flex">
        <Link
          to="/products"
          className="inline-flex items-center gap-1 text-xs font-bold text-brand-accent hover:text-brand-primary dark:hover:text-white transition-colors"
        >
          <ChevronLeft className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
          <span>Back to catalog</span>
        </Link>
      </div>

      {/* Header */}
      <div className="flex flex-col gap-2 border-b border-slate-100 dark:border-white/5 pb-6">
        <span className="text-[10px] font-extrabold tracking-widest text-brand-gold uppercase flex items-center gap-1.5">
          <Search className="w-3.5 h-3.5" />
          Search results
        </span>
        <h1 className="text-xl sm:text-3xl font-extrabold text-brand-primary dark:text-white uppercase tracking-wider">
          Results for "{searchQuery}"
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Showing {products.length} matching premium accessories for your devices.
        </p>
      </div>

      {/* Results Grid */}
      <ProductGrid products={products} isLoading={isLoading} />
    </div>
  );
};
