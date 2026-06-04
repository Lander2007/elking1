import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';
import { Product } from '../../types';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { useUIStore } from '../../store/uiStore';
import { BRANDS, MODELS, CATEGORIES } from '../../lib/mockData';

const productSchema = z.object({
  name: z.string().min(3, 'English title must be at least 3 characters'),
  nameAr: z.string().min(3, 'Arabic title must be at least 3 characters'),
  brand: z.enum(['samsung', 'iphone']),
  model: z.string().min(1, 'Model is required'),
  category: z.string().min(1, 'Category is required'),
  price: z.string().refine(val => !isNaN(parseFloat(val)) && parseFloat(val) > 0, {
    message: 'Price must be a valid number greater than 0'
  }),
  originalPrice: z.string().optional().refine(val => !val || (!isNaN(parseFloat(val)) && parseFloat(val) > 0), {
    message: 'Original price must be a valid number greater than 0'
  }),
  images: z.string().min(5, 'At least one image URL is required'),
  colors: z.string().min(3, 'At least one color color name is required'),
  material: z.string().min(2, 'Material name is required'),
  weight: z.string().min(1, 'Weight is required'),
  warranty: z.string().min(2, 'Warranty info is required'),
  stock: z.string().refine(val => !isNaN(parseInt(val)) && parseInt(val) >= 0, {
    message: 'Stock must be 0 or more'
  }),
  tags: z.string().min(2, 'At least one tag is required')
});

type ProductFormData = z.infer<typeof productSchema>;

interface ProductFormProps {
  product?: Product | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export const ProductForm: React.FC<ProductFormProps> = ({ product, onSuccess, onCancel }) => {
  const { t } = useTranslation();
  const { showToast } = useUIStore();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: product?.name || '',
      nameAr: product?.nameAr || '',
      brand: product?.brand || 'iphone',
      model: product?.model || 'iphone-16-pro-max',
      category: product?.category || 'Premium Cases',
      price: product?.price ? String(product.price) : '',
      originalPrice: product?.originalPrice ? String(product.originalPrice) : '',
      images: product?.images.join(', ') || 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=600',
      colors: product?.colors.join(', ') || 'Obsidian Black, Deep Blue',
      material: product?.material || 'Kevlar / Aramid Fiber',
      weight: product?.weight || '18g',
      warranty: product?.warranty || '2 Years Warranty',
      stock: product?.stock !== undefined ? String(product.stock) : '10',
      tags: product?.tags.join(', ') || 'Magsafe, Slim, Protective'
    }
  });

  const selectedBrand = watch('brand');

  // Automatically update model options when brand is swapped
  React.useEffect(() => {
    if (product) return; // Keep existing value when editing
    const brandModels = MODELS[selectedBrand] || [];
    if (brandModels.length > 0) {
      setValue('model', brandModels[0].id);
    }
  }, [selectedBrand, product, setValue]);

  const handleFormSubmit = async (data: ProductFormData) => {
    setIsSubmitting(true);

    const formattedProduct: Omit<Product, 'id'> & { id?: string } = {
      name: data.name,
      nameAr: data.nameAr,
      brand: data.brand,
      model: data.model,
      category: data.category,
      price: parseFloat(data.price),
      originalPrice: data.originalPrice ? parseFloat(data.originalPrice) : undefined,
      images: data.images.split(',').map((img) => img.trim()),
      colors: data.colors.split(',').map((c) => c.trim()),
      material: data.material,
      weight: data.weight,
      warranty: data.warranty,
      stock: parseInt(data.stock),
      tags: data.tags.split(',').map((t) => t.trim()),
      rating: product?.rating || 5.0,
      reviewCount: product?.reviewCount || 0
    };

    if (product) {
      formattedProduct.id = product.id;
    }

    try {
      const url = product ? `/api/admin/products/${product.id}` : '/api/admin/products';
      const method = product ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formattedProduct)
      });

      if (!response.ok) {
        throw new Error('Failed to save product');
      }

      showToast(
        product ? 'Product updated successfully' : 'Product created successfully',
        'success'
      );
      onSuccess();
    } catch (err: any) {
      showToast(err.message || 'Operation failed', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-5 text-left">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Name English */}
        <Input
          label="Product Name (English)"
          placeholder="e.g. Aramid Fiber Armor Case"
          error={errors.name?.message}
          {...register('name')}
        />

        {/* Name Arabic */}
        <Input
          label="Product Name (Arabic)"
          placeholder="مثال: غطاء حماية ألياف الأراميد"
          error={errors.nameAr?.message}
          {...register('nameAr')}
        />

        {/* Brand */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-brand-primary/75 dark:text-white/75">
            Brand
          </label>
          <select
            {...register('brand')}
            className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-brand-surface-dark border border-slate-200 dark:border-white/10 rounded-btn text-brand-primary dark:text-white outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent/30"
          >
            {BRANDS.map(b => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </select>
        </div>

        {/* Model */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-brand-primary/75 dark:text-white/75">
            Device Model
          </label>
          <select
            {...register('model')}
            className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-brand-surface-dark border border-slate-200 dark:border-white/10 rounded-btn text-brand-primary dark:text-white outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent/30"
          >
            {(MODELS[selectedBrand] || []).map(m => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </select>
        </div>

        {/* Category */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-brand-primary/75 dark:text-white/75">
            Category
          </label>
          <select
            {...register('category')}
            className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-brand-surface-dark border border-slate-200 dark:border-white/10 rounded-btn text-brand-primary dark:text-white outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent/30"
          >
            {CATEGORIES.map(c => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Stock */}
        <Input
          label="Stock Level"
          type="number"
          placeholder="e.g. 50"
          error={errors.stock?.message}
          {...register('stock')}
        />

        {/* Price */}
        <Input
          label="Retail Price ($)"
          type="text"
          placeholder="e.g. 49.99"
          error={errors.price?.message}
          {...register('price')}
        />

        {/* Original Price */}
        <Input
          label="Original Price ($) - Optional"
          type="text"
          placeholder="e.g. 59.99"
          error={errors.originalPrice?.message}
          {...register('originalPrice')}
        />

        {/* Material */}
        <Input
          label="Material"
          placeholder="e.g. Horween Leather"
          error={errors.material?.message}
          {...register('material')}
        />

        {/* Weight */}
        <Input
          label="Weight"
          placeholder="e.g. 25g"
          error={errors.weight?.message}
          {...register('weight')}
        />

        {/* Warranty */}
        <Input
          label="Warranty Info"
          placeholder="e.g. 2 Years Warranty"
          error={errors.warranty?.message}
          {...register('warranty')}
        />

        {/* Tags */}
        <Input
          label="Search Tags (comma separated)"
          placeholder="Magsafe, Leather, Slim"
          error={errors.tags?.message}
          {...register('tags')}
        />

        {/* Images */}
        <div className="md:col-span-2">
          <Input
            label="Image URLs (comma separated)"
            placeholder="URL 1, URL 2..."
            error={errors.images?.message}
            {...register('images')}
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100 dark:border-white/5">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onCancel}
        >
          {t('common.cancel')}
        </Button>
        <Button
          type="submit"
          variant="accent"
          size="sm"
          isLoading={isSubmitting}
        >
          {t('common.save')}
        </Button>
      </div>
    </form>
  );
};
