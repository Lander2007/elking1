import * as React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MODELS, BRANDS } from '../../lib/mockData';
import { Smartphone, ChevronRight } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';

interface MegaMenuProps {
  onClose?: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ onClose }) => {
  const { t } = useTranslation();
  const language = useUIStore((state) => state.language);
  const isRTL = language === 'ar';

  return (
    <div className="absolute top-full left-0 right-0 bg-white dark:bg-brand-surface-dark border-b border-slate-100 dark:border-white/5 shadow-card-hover z-50 py-8 px-6 lg:px-16 grid grid-cols-2 gap-8 animate-fadeIn"
      onMouseLeave={() => onClose && onClose()}
    >
      {BRANDS.map((brand) => {
        const brandModels = MODELS[brand.id as keyof typeof MODELS] || [];
        
        return (
          <div key={brand.id} className="flex flex-col gap-4 border-r last:border-0 border-slate-100 dark:border-white/5 pr-4 rtl:pl-4 rtl:pr-0 rtl:border-r-0 rtl:border-l rtl:last:border-0">
            <div className="flex items-center gap-3.5 pb-2.5 border-b border-slate-100 dark:border-white/5">
              <div className="p-2 bg-brand-accent/10 rounded-btn">
                <Smartphone className="w-5 h-5 text-brand-accent" />
              </div>
              <div>
                <h4 className="text-md font-bold text-brand-primary dark:text-white">
                  {language === 'ar' ? brand.nameAr : brand.name}
                </h4>
                <p className="text-xs text-slate-400">
                  {t('home.heroSubtitle')}
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              {brandModels.map((model) => (
                <Link
                  key={model.id}
                  to={`/brand/${brand.id}/${model.id}`}
                  onClick={onClose}
                  className="flex items-center justify-between p-2 rounded-btn hover:bg-slate-50 dark:hover:bg-white/5 text-sm text-slate-600 dark:text-slate-300 hover:text-brand-accent dark:hover:text-brand-accent transition-all duration-200 group"
                >
                  <span>{language === 'ar' ? model.nameAr : model.name}</span>
                  <ChevronRight className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ${isRTL ? 'rotate-180' : ''}`} />
                </Link>
              ))}
            </div>
            
            <div className="mt-2">
              <Link
                to={`/brand/${brand.id}`}
                onClick={onClose}
                className="inline-flex items-center text-xs font-bold text-brand-gold hover:text-brand-accent transition-colors gap-1"
              >
                <span>{t('common.all')} {language === 'ar' ? brand.nameAr : brand.name} {t('common.brands').toLowerCase()}</span>
                <ChevronRight className={`w-3.5 h-3.5 ${isRTL ? 'rotate-180' : ''}`} />
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );

};
