import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { Loader2, ArrowRight } from 'lucide-react';
import { Product } from '../../types';

interface AutocompleteDropdownProps {
  results: Product[];
  isLoading: boolean;
  onSelect: (id: string) => void;
  language: 'en' | 'ar';
  query: string;
}

export const AutocompleteDropdown: React.FC<AutocompleteDropdownProps> = ({
  results,
  isLoading,
  onSelect,
  language,
  query
}) => {
  const { t } = useTranslation();

  return (
    <div className="absolute top-full left-0 right-0 mt-1.5 bg-white dark:bg-brand-surface-dark border border-slate-200 dark:border-white/10 rounded-card shadow-card-hover z-50 overflow-hidden max-h-[380px] overflow-y-auto animate-fadeIn">
      {isLoading && (
        <div className="flex items-center justify-center p-6 text-slate-400">
          <Loader2 className="w-5 h-5 animate-spin mr-2" />
          <span className="text-xs">{t('common.loading')}</span>
        </div>
      )}

      {!isLoading && results.length === 0 && (
        <div className="p-6 text-center text-xs text-slate-400">
          {language === 'ar' ? 'لا توجد نتائج مطابقة لبحثك' : 'No accessories match your search'}
        </div>
      )}

      {!isLoading && results.length > 0 && (
        <div className="flex flex-col">
          <div className="px-3.5 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-white/[0.01]">
            {language === 'ar' ? 'المنتجات المقترحة' : 'Suggested Accessories'}
          </div>
          
          {results.slice(0, 5).map((product) => (
            <button
              key={product.id}
              onClick={() => onSelect(product.id)}
              className="flex items-center gap-3.5 p-3 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors text-left rtl:text-right w-full border-b last:border-b-0 border-slate-100 dark:border-white/[0.03] cursor-pointer"
            >
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-10 h-10 object-cover rounded-btn bg-slate-100 dark:bg-white/5 border border-slate-200/50 dark:border-white/5"
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-semibold text-brand-primary dark:text-white truncate">
                  {language === 'ar' ? product.nameAr : product.name}
                </h4>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  {product.category} &bull; {product.model.replace('-', ' ').toUpperCase()}
                </p>
              </div>
              <div className="text-xs font-bold text-brand-accent dark:text-white">
                {product.price.toFixed(2)} {t('common.currency')}
              </div>
            </button>
          ))}

          {results.length > 5 && (
            <div className="p-2 bg-slate-50/50 dark:bg-white/[0.01] border-t border-slate-100 dark:border-white/5 text-center">
              <span className="text-[10px] font-semibold text-brand-accent">
                {language === 'ar' ? `وعرض ${results.length - 5} نتائج إضافية` : `And ${results.length - 5} more matches`}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
