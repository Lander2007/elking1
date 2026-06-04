import * as React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCartStore } from '../../store/cartStore';
import { useUIStore } from '../../store/uiStore';
import { Product } from '../../types';
import { Badge } from '../ui/Badge';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { t } = useTranslation();
  const language = useUIStore((state) => state.language);
  const { addItem } = useCartStore();
  const { showToast, setCartOpen } = useUIStore();
  const [hovered, setHovered] = React.useState(false);

  const discountPercentage = React.useMemo(() => {
    if (!product.originalPrice) return 0;
    return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  }, [product.price, product.originalPrice]);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Choose the first color as default for quick add
    const defaultColor = product.colors[0] || 'Default';
    addItem(product, defaultColor, 1);
    
    showToast(
      language === 'ar' 
        ? `تم إضافة ${product.nameAr} إلى السلة` 
        : `Added ${product.name} to cart`,
      'success'
    );
    setCartOpen(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative bg-white dark:bg-brand-surface-dark border border-slate-100 dark:border-white/5 rounded-card overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col h-full"
    >
      {/* Badges Overlay */}
      <div className="absolute top-3.5 left-3.5 right-3.5 z-10 flex flex-wrap gap-1.5 justify-between pointer-events-none">
        <div className="flex flex-col gap-1.5 items-start">
          {product.isNew && <Badge variant="primary">{language === 'ar' ? 'جديد' : 'NEW'}</Badge>}
          {discountPercentage > 0 && (
            <Badge variant="danger">
              -{discountPercentage}%
            </Badge>
          )}
        </div>
        {product.isFeatured && (
          <Badge variant="gold">
            {language === 'ar' ? 'مميز' : '★ FEATURED'}
          </Badge>
        )}
      </div>

      {/* Image container with link */}
      <Link to={`/product/${product.id}`} className="relative overflow-hidden aspect-square bg-slate-50 dark:bg-white/[0.02] flex items-center justify-center flex-shrink-0 cursor-pointer">
        <img
          src={hovered && product.images[1] ? product.images[1] : product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
        />
        
        {/* Quick action overlay */}
        <div className="absolute inset-0 bg-brand-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2.5">
          <button
            onClick={handleQuickAdd}
            disabled={product.stock === 0}
            className="p-3 rounded-full bg-white text-brand-primary dark:bg-brand-surface-dark dark:text-white hover:bg-brand-accent hover:text-white dark:hover:bg-brand-accent transition-all duration-200 shadow-md cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
            title={t('common.addToCart')}
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
          
          <span 
            className="p-3 rounded-full bg-white text-brand-primary dark:bg-brand-surface-dark dark:text-white hover:bg-brand-accent hover:text-white dark:hover:bg-brand-accent transition-all duration-200 shadow-md cursor-pointer"
            title={t('common.viewDetails')}
          >
            <Eye className="w-5 h-5" />
          </span>
        </div>
      </Link>

      {/* Card Info details */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div className="flex flex-col gap-1.5">
          {/* Brand/Model details & star ratings */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              {product.brand === 'samsung' ? 'Samsung Ultra' : 'iPhone Pro'}
            </span>
            <div className="flex items-center gap-0.5 text-brand-gold">
              <Star className="w-3.5 h-3.5 fill-brand-gold stroke-brand-gold" />
              <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                {product.rating}
              </span>
            </div>
          </div>

          {/* Product Title */}
          <Link to={`/product/${product.id}`} className="text-xs sm:text-sm font-bold text-brand-primary dark:text-white hover:text-brand-accent dark:hover:text-brand-accent transition-colors line-clamp-2">
            {language === 'ar' ? product.nameAr : product.name}
          </Link>
          
          {/* Color Dots Indicators */}
          <div className="flex items-center gap-1.5 my-1.5">
            {product.colors.map((color) => (
              <span
                key={color}
                className="w-2.5 h-2.5 rounded-full border border-slate-200/50 dark:border-white/10"
                style={{
                  backgroundColor: 
                    color.toLowerCase().includes('black') || color.toLowerCase().includes('carbon') || color.toLowerCase().includes('obsidian') ? '#0d0d14' :
                    color.toLowerCase().includes('red') || color.toLowerCase().includes('crimson') ? '#b91c1c' :
                    color.toLowerCase().includes('silver') || color.toLowerCase().includes('titanium') || color.toLowerCase().includes('clear') ? '#cbd5e1' :
                    color.toLowerCase().includes('blue') ? '#1e3a8a' :
                    color.toLowerCase().includes('green') || color.toLowerCase().includes('olive') ? '#14532d' :
                    color.toLowerCase().includes('brown') || color.toLowerCase().includes('chestnut') ? '#78350f' :
                    color.toLowerCase().includes('gold') ? '#d97706' : '#cbd5e1'
                }}
                title={color}
              />
            ))}
          </div>
        </div>

        {/* Price & Stock */}
        <div className="mt-2.5 pt-2.5 border-t border-slate-50 dark:border-white/[0.03] flex items-center justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm font-extrabold text-brand-accent dark:text-white">
              {product.price.toFixed(2)} {t('common.currency')}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-slate-400 line-through">
                {product.originalPrice.toFixed(2)} {t('common.currency')}
              </span>
            )}
          </div>
          
          {product.stock === 0 ? (
            <span className="text-[10px] font-bold text-rose-500 uppercase">
              {t('common.outOfStock')}
            </span>
          ) : product.stock <= 5 ? (
            <span className="text-[10px] font-bold text-amber-500 uppercase">
              Only {product.stock} left
            </span>
          ) : (
            <span className="text-[10px] font-semibold text-slate-400">
              {t('product.inStock')}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};
