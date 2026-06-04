import * as React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { Product } from '../types';
import { ProductDetail as ProductDetailComponent } from '../components/product/ProductDetail';
import { Skeleton } from '../components/ui/Skeleton';
import { ChevronLeft } from 'lucide-react';
import { useUIStore } from '../store/uiStore';

export const ProductDetail: React.FC = () => {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const language = useUIStore((state) => state.language);
  const isRTL = language === 'ar';

  // Fetch product detail
  const { data: product, isLoading, error } = useQuery<Product>({
    queryKey: ['productDetail', id],
    queryFn: async () => {
      const res = await fetch(`/api/products/${id}`);
      if (!res.ok) throw new Error('Product not found');
      return res.json();
    },
    enabled: !!id
  });

  if (isLoading) {
    return (
      <div className="pb-16 pt-24 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        <Skeleton className="h-4 w-28" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-6">
            <Skeleton className="aspect-square w-full rounded-card" />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-12 w-full mt-6" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-24 px-4 max-w-md mx-auto flex flex-col gap-4">
        <h2 className="text-xl font-bold text-rose-500">Accessory Not Found</h2>
        <p className="text-xs text-slate-400">
          The requested product may have been discontinued or moved by administration.
        </p>
        <Link 
          to="/products" 
          className="text-xs font-bold text-brand-accent hover:text-brand-primary dark:hover:text-white transition-colors"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-16 pt-24 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
      {/* Back Link */}
      <div className="flex mb-6">
        <Link
          to={product.brand === 'samsung' ? '/brand/samsung' : '/brand/iphone'}
          className="inline-flex items-center gap-1 text-xs font-bold text-brand-accent hover:text-brand-primary dark:hover:text-white transition-colors"
        >
          <ChevronLeft className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
          <span>Back to {product.brand === 'samsung' ? 'Samsung' : 'iPhone'} catalog</span>
        </Link>
      </div>

      <ProductDetailComponent product={product} />
    </div>
  );
};
