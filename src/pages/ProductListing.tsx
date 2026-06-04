import * as React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { Product } from '../types';
import { ProductFilter } from '../components/product/ProductFilter';
import { ProductGrid } from '../components/product/ProductGrid';
import { SlidersHorizontal } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const ProductListing: React.FC = () => {
  const { t } = useTranslation();

  // Filters State
  const [selectedBrand, setSelectedBrand] = React.useState<'samsung' | 'iphone' | null>(null);
  const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null);
  const [maxPrice, setMaxPrice] = React.useState<number>(120);
  const [sortBy, setSortBy] = React.useState<string>('featured');
  const [showMobileFilters, setShowMobileFilters] = React.useState(false);

  // Fetch all products
  const { data: allProducts = [], isLoading } = useQuery<Product[]>({
    queryKey: ['allProducts'],
    queryFn: async () => {
      const res = await fetch('/api/products');
      if (!res.ok) throw new Error('Failed to load products');
      return res.json();
    }
  });

  // Reset all filters helper
  const handleClearAll = () => {
    setSelectedBrand(null);
    setSelectedCategory(null);
    setMaxPrice(120);
    setSortBy('featured');
  };

  // Perform reactive client-side filtering and sorting
  const filteredProducts = React.useMemo(() => {
    let result = [...allProducts];

    // Filter by Brand
    if (selectedBrand) {
      result = result.filter((p) => p.brand === selectedBrand);
    }

    // Filter by Category
    if (selectedCategory) {
      result = result.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Filter by Price
    result = result.filter((p) => p.price <= maxPrice);

    // Sorting
    if (sortBy === 'featured') {
      result = result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    } else if (sortBy === 'price-asc') {
      result = result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result = result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result = result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [allProducts, selectedBrand, selectedCategory, maxPrice, sortBy]);

  return (
    <div className="pb-16 pt-24 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
      
      {/* Page Header */}
      <div className="flex flex-col gap-2 pb-6 border-b border-slate-100 dark:border-white/5 mb-8">
        <h1 className="text-xl sm:text-3xl font-extrabold text-brand-primary dark:text-white uppercase tracking-wider">
          {t('nav.allProducts')}
        </h1>
        <p className="text-xs text-slate-400">
          Shield your iPhone Pro or Galaxy Ultra with aramid fibers and sapphire glass armor.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Mobile Filter toggle button */}
        <div className="lg:hidden col-span-1 flex gap-2">
          <Button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            variant="outline"
            className="w-full flex items-center justify-center gap-2 font-bold py-3 text-xs"
            leftIcon={<SlidersHorizontal className="w-4 h-4" />}
          >
            {showMobileFilters ? 'Hide Filters' : 'Show Filters'}
          </Button>
        </div>

        {/* Left Column: Filters Sidebar (3 cols) */}
        <div className={`lg:col-span-3 ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>
          <ProductFilter
            selectedBrand={selectedBrand}
            setSelectedBrand={setSelectedBrand}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            sortBy={sortBy}
            setSortBy={setSortBy}
            onClearAll={handleClearAll}
          />
        </div>

        {/* Right Column: Grid listings (9 cols) */}
        <div className="lg:col-span-9 flex flex-col gap-6">
          {/* Header count display */}
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold bg-slate-50 dark:bg-white/[0.01] p-3 rounded border border-slate-100 dark:border-white/5">
            <span>Showing {filteredProducts.length} premium accessories</span>
            <span>All filters active</span>
          </div>

          <ProductGrid products={filteredProducts} isLoading={isLoading} />
        </div>

      </div>

    </div>
  );
};
