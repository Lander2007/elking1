import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { CATEGORIES } from '../../lib/mockData';
import { cn } from '../../lib/utils';
import { X, Filter, RotateCcw } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';

interface ProductFilterProps {
  selectedBrand: 'samsung' | 'iphone' | null;
  setSelectedBrand: (brand: 'samsung' | 'iphone' | null) => void;
  selectedCategory: string | null;
  setSelectedCategory: (category: string | null) => void;
  maxPrice: number;
  setMaxPrice: (price: number) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  onClearAll: () => void;
}

export const ProductFilter: React.FC<ProductFilterProps> = ({
  selectedBrand,
  setSelectedBrand,
  selectedCategory,
  setSelectedCategory,
  maxPrice,
  setMaxPrice,
  sortBy,
  setSortBy,
  onClearAll
}) => {
  const { t } = useTranslation();
  const language = useUIStore((state) => state.language);

  return (
    <div className="flex flex-col gap-6 bg-white dark:bg-brand-surface-dark p-5 rounded-card border border-slate-100 dark:border-white/5 sticky top-24">
      {/* Header */}
      <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 dark:border-white/5">
        <h3 className="text-sm font-bold uppercase tracking-wider text-brand-primary dark:text-white flex items-center gap-2">
          <Filter className="w-4 h-4 text-brand-accent" />
          <span>{t('product.filters')}</span>
        </h3>
        <button
          onClick={onClearAll}
          className="text-xs text-slate-400 hover:text-brand-accent transition-colors flex items-center gap-1 cursor-pointer font-semibold"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Clear</span>
        </button>
      </div>

      {/* Brand Selector */}
      <div className="flex flex-col gap-2.5">
        <h4 className="text-xs font-bold text-brand-primary dark:text-white">
          {t('product.brand')}
        </h4>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedBrand(null)}
            className={cn(
              "px-3 py-1.5 text-xs font-semibold rounded-btn border transition-all cursor-pointer",
              selectedBrand === null
                ? "bg-brand-primary border-brand-primary text-white dark:bg-white dark:text-brand-primary"
                : "border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/20"
            )}
          >
            {t('common.all')}
          </button>
          <button
            onClick={() => setSelectedBrand('iphone')}
            className={cn(
              "px-3 py-1.5 text-xs font-semibold rounded-btn border transition-all cursor-pointer",
              selectedBrand === 'iphone'
                ? "bg-brand-primary border-brand-primary text-white dark:bg-white dark:text-brand-primary"
                : "border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/20"
            )}
          >
            iPhone
          </button>
          <button
            onClick={() => setSelectedBrand('samsung')}
            className={cn(
              "px-3 py-1.5 text-xs font-semibold rounded-btn border transition-all cursor-pointer",
              selectedBrand === 'samsung'
                ? "bg-brand-primary border-brand-primary text-white dark:bg-white dark:text-brand-primary"
                : "border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/20"
            )}
          >
            Samsung
          </button>
        </div>
      </div>

      {/* Category selector */}
      <div className="flex flex-col gap-2.5">
        <h4 className="text-xs font-bold text-brand-primary dark:text-white">
          {t('product.category')}
        </h4>
        <div className="flex flex-col gap-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={cn(
              "text-xs text-left rtl:text-right py-1 px-2 rounded hover:bg-slate-50 dark:hover:bg-white/5 transition-colors font-semibold cursor-pointer",
              selectedCategory === null
                ? "text-brand-accent dark:text-brand-accent bg-brand-accent/5"
                : "text-slate-600 dark:text-slate-400"
            )}
          >
            {t('common.all')}
          </button>
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.name;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.name)}
                className={cn(
                  "text-xs text-left rtl:text-right py-1 px-2 rounded hover:bg-slate-50 dark:hover:bg-white/5 transition-colors font-semibold cursor-pointer",
                  isSelected
                    ? "text-brand-accent dark:text-brand-accent bg-brand-accent/5"
                    : "text-slate-600 dark:text-slate-400"
                )}
              >
                {language === 'ar' ? cat.nameAr : cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Slider */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between text-xs font-bold text-brand-primary dark:text-white">
          <span>{t('product.priceRange')}</span>
          <span className="text-brand-accent">
            Max: {maxPrice} {t('common.currency')}
          </span>
        </div>
        <input
          type="range"
          min="10"
          max="120"
          step="5"
          value={maxPrice}
          onChange={(e) => setMaxPrice(parseInt(e.target.value))}
          className="w-full accent-brand-accent bg-slate-100 dark:bg-white/10 h-1.5 rounded-full cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-400">
          <span>10 {t('common.currency')}</span>
          <span>120 {t('common.currency')}</span>
        </div>
      </div>

      {/* Sorting */}
      <div className="flex flex-col gap-2.5">
        <h4 className="text-xs font-bold text-brand-primary dark:text-white">
          {t('product.sortBy')}
        </h4>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-btn text-brand-primary dark:text-white focus:outline-none focus:border-brand-accent outline-none"
        >
          <option value="featured">{t('product.sortFeatured')}</option>
          <option value="price-asc">{t('product.sortPriceLowHigh')}</option>
          <option value="price-desc">{t('product.sortPriceHighLow')}</option>
          <option value="rating">{t('product.sortRating')}</option>
        </select>
      </div>
    </div>
  );
};
