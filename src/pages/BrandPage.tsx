import * as React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useUIStore } from '../store/uiStore';
import { MODELS, BRANDS } from '../lib/mockData';
import { Product } from '../types';
import { ProductGrid } from '../components/product/ProductGrid';
import { ChevronRight, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';

export const BrandPage: React.FC = () => {
  const { t } = useTranslation();
  const { brandId } = useParams<{ brandId: 'samsung' | 'iphone' }>();
  const language = useUIStore((state) => state.language);
  const isRTL = language === 'ar';

  const brandInfo = React.useMemo(() => {
    return BRANDS.find(b => b.id === brandId);
  }, [brandId]);

  const modelOptions = React.useMemo(() => {
    if (!brandId) return [];
    return MODELS[brandId] || [];
  }, [brandId]);

  // Fetch accessories matching this brand
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ['productsByBrand', brandId],
    queryFn: async () => {
      const res = await fetch(`/api/products?brand=${brandId}`);
      if (!res.ok) throw new Error('Failed to load products');
      return res.json();
    },
    enabled: !!brandId
  });

  if (!brandInfo) {
    return (
      <div className="text-center py-20">
        <h2 className="text-lg font-bold text-red-500">Brand not found</h2>
        <Link to="/" className="text-sm text-brand-accent mt-2 inline-block">Back Home</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-12 pb-16 pt-24 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
      {/* Brand Header Banner */}
      <section className="bg-gradient-to-r from-brand-primary to-slate-900 dark:from-brand-surface-dark dark:to-slate-950 text-white rounded-card p-8 sm:p-12 border border-slate-800 dark:border-white/5 flex flex-col sm:flex-row items-center gap-6 justify-between shadow-card relative overflow-hidden">
        <div className="absolute -top-12 -left-12 w-64 h-64 rounded-full bg-brand-accent/10 blur-2xl" />
        
        <div className="relative z-10 flex flex-col gap-2 text-center sm:text-left rtl:sm:text-right">
          <span className="text-[10px] font-extrabold tracking-widest text-brand-gold uppercase">
            Official Accessories
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-wider">
            {language === 'ar' ? brandInfo.nameAr : brandInfo.name} Shielding
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md">
            Browse premium protective cases, heavy-duty armor, 9H tempered glass screen protectors and GaN fast chargers.
          </p>
        </div>

        <img
          src={brandInfo.logo}
          alt={brandInfo.name}
          className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-card border-2 border-white/10 shadow-lg relative z-10 flex-shrink-0"
        />
      </section>

      {/* Model Accordion/Filter selectors */}
      <section className="flex flex-col gap-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-brand-primary dark:text-white pb-2 border-b border-slate-100 dark:border-white/5">
          {t('common.models')}
        </h3>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {modelOptions.map((model) => (
            <Link
              key={model.id}
              to={`/brand/${brandId}/${model.id}`}
              className="flex flex-col gap-3 p-4 bg-white dark:bg-brand-surface-dark border border-slate-100 dark:border-white/5 rounded-card hover:border-brand-accent dark:hover:border-brand-accent hover:shadow-card-hover transition-all duration-300 group"
            >
              <div className="w-8 h-8 rounded-btn bg-brand-accent/10 text-brand-accent flex items-center justify-center group-hover:bg-brand-accent group-hover:text-white transition-colors">
                <Smartphone className="w-4.5 h-4.5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-brand-primary dark:text-white group-hover:text-brand-accent transition-colors truncate">
                  {language === 'ar' ? model.nameAr : model.name}
                </span>
                <span className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-0.5">
                  View options <ChevronRight className={`w-3 h-3 ${isRTL ? 'rotate-180' : ''}`} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Brand Products listings */}
      <section className="flex flex-col gap-6">
        <h3 className="text-sm font-bold uppercase tracking-wider text-brand-primary dark:text-white pb-2 border-b border-slate-100 dark:border-white/5">
          All {brandInfo.name} Accessories
        </h3>
        
        <ProductGrid products={products} isLoading={isLoading} />
      </section>

    </div>
  );
};
