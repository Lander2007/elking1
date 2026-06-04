import { useQuery } from '@tanstack/react-query';
import { Product } from '../types';

interface UseProductsFilters {
  brand?: 'samsung' | 'iphone' | null;
  category?: string | null;
  featured?: boolean;
  model?: string | null;
}

export function useProducts(filters: UseProductsFilters = {}) {
  const { brand, category, featured, model } = filters;

  return useQuery<Product[]>({
    queryKey: ['products', brand, category, featured, model],
    queryFn: async () => {
      const url = new URL('/api/products', window.location.origin);
      
      if (brand) url.searchParams.append('brand', brand);
      if (category) url.searchParams.append('category', category);
      if (model) url.searchParams.append('model', model);
      if (featured) url.searchParams.append('featured', 'true');

      const res = await fetch(url.toString());
      if (!res.ok) {
        throw new Error('Failed to load products');
      }
      return res.json();
    }
  });
}
