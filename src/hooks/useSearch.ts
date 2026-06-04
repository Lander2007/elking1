import { useQuery } from '@tanstack/react-query';
import { Product } from '../types';

export function useSearch(query: string) {
  return useQuery<Product[]>({
    queryKey: ['search', query],
    queryFn: async () => {
      if (!query.trim()) return [];
      const res = await fetch(`/api/search?q=${encodeURIComponent(query.trim())}`);
      if (!res.ok) {
        throw new Error('Search failed');
      }
      return res.json();
    },
    enabled: query.trim().length > 0
  });
}
