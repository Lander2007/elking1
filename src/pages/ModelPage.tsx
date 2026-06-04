import * as React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useUIStore } from '../store/uiStore';
import { MODELS } from '../lib/mockData';
import { Product } from '../types';
import { ProductGrid } from '../components/product/ProductGrid';
import { ChevronLeft } from 'lucide-react';

export const ModelPage: React.FC = () => {
  const { t } = useTranslation();
  const { brandId, modelId } = useParams<{ brandId: 'samsung' | 'iphone'; modelId: string }>();
  const language = useUIStore((state) => state.language);
  const isRTL = language === 'ar';

  const modelInfo = React.useMemo(() => {
    if (!brandId || !modelId) return null;
    const brandModels = MODELS[brandId] || [];
    return brandModels.find(m => m.id === modelId);
  }, [brandId, modelId]);

  // Fetch products matching this model
  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ['productsByModel', modelId],
    queryFn: async () => {
      const res = await fetch(`/api/products?model=${modelId}`);
      if (!res.ok) throw new Error('Failed to load products');
      return res.json();
    },
    enabled: !!modelId
  });

  if (!modelInfo) {
    return (
      <div className="text-center py-20">
        <h2 className="text-lg font-bold text-red-500">Model not found</h2>
        <Link to="/" className="text-sm text-brand-accent mt-2 inline-block">Back Home</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 pb-16 pt-24 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
      {/* Breadcrumb / Back Link */}
      <div className="flex">
        <Link
          to={`/brand/${brandId}`}
          className="inline-flex items-center gap-1 text-xs font-bold text-brand-accent hover:text-brand-primary dark:hover:text-white transition-colors"
        >
          <ChevronLeft className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
          <span>Back to {brandId === 'samsung' ? 'Samsung' : 'iPhone'}</span>
        </Link>
      </div>

      {/* Model Info Header */}
      <div className="flex flex-col gap-2 border-b border-slate-100 dark:border-white/5 pb-6">
        <span className="text-[10px] font-extrabold tracking-widest text-brand-gold uppercase">
          Device Accessories
        </span>
        <h1 className="text-xl sm:text-3xl font-extrabold text-brand-primary dark:text-white uppercase tracking-wider">
          {language === 'ar' ? modelInfo.nameAr : modelInfo.name} Accessories
        </h1>
        <p className="text-xs text-slate-400 mt-1 max-w-xl">
          Fitted premium shielding including aramid fiber cases, leather wallets, camera lens armor rings and sapphire glass shields.
        </p>
      </div>

      {/* Products list */}
      <ProductGrid products={products} isLoading={isLoading} />
    </div>
  );
};
