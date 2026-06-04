import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { useCartStore } from '../../store/cartStore';
import { useUIStore } from '../../store/uiStore';
import { Product } from '../../types';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Star, Shield, Truck, Sparkles, Plus, Minus, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductDetailProps {
  product: Product;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product }) => {
  const { t } = useTranslation();
  const language = useUIStore((state) => state.language);
  const { addItem } = useCartStore();
  const { showToast, setCartOpen } = useUIStore();
  
  const [activeImage, setActiveImage] = React.useState(product.images[0]);
  const [selectedColor, setSelectedColor] = React.useState(product.colors[0] || 'Default');
  const [quantity, setQuantity] = React.useState(1);

  React.useEffect(() => {
    setActiveImage(product.images[0]);
    setSelectedColor(product.colors[0] || 'Default');
    setQuantity(1);
  }, [product]);

  const handleIncrement = () => {
    if (quantity < product.stock) {
      setQuantity(q => q + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(q => q - 1);
    }
  };

  const handleAddToCart = () => {
    addItem(product, selectedColor, quantity);
    showToast(
      language === 'ar'
        ? `تم إضافة ${quantity} من ${product.nameAr} إلى السلة`
        : `Added ${quantity} x ${product.name} to cart`,
      'success'
    );
    setCartOpen(true);
  };

  // Mock reviews list for premium UI
  const mockReviews = [
    { id: 1, author: 'Sultan A.', rating: 5, date: 'May 12, 2026', comment: language === 'ar' ? 'جودة رائعة جداً، ألياف الأراميد تعطي ملمساً ممتازاً وهاتفاً محمياً بالكامل.' : 'Exceptional quality. The aramid fiber feels super premium and does not add bulk.' },
    { id: 2, author: 'Emma L.', rating: 5, date: 'April 28, 2026', comment: language === 'ar' ? 'حامي الكاميرا مدمج بشكل رائع وواضح جداً، أنصح به بشدة!' : 'The lens protection is brilliant and clean. Highly recommended accessory.' },
    { id: 3, author: 'Omar K.', rating: 4, date: 'March 15, 2026', comment: language === 'ar' ? 'التصميم نحيف ومناسب جداً للشاحن اللاسلكي. الشحن سريع.' : 'Super slim fit, wireless charging works perfectly without removing the case.' }
  ];

  return (
    <div className="flex flex-col gap-12 bg-transparent">
      {/* Product top section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Media Gallery (5 cols) */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-square bg-white dark:bg-brand-surface-dark border border-slate-100 dark:border-white/5 rounded-card overflow-hidden flex items-center justify-center relative p-2 shadow-card"
          >
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover rounded-card transition-all duration-300"
            />
          </motion.div>
          
          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex items-center gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-20 rounded-btn border-2 bg-white dark:bg-brand-surface-dark overflow-hidden transition-all cursor-pointer p-0.5 ${
                    activeImage === img ? 'border-brand-accent' : 'border-slate-200 dark:border-white/10 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover rounded-btn" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Info & Action panel (7 cols) */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="flex flex-col gap-2.5">
            {/* Category / Model Breadcrumbs */}
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
              <span>{product.brand.toUpperCase()}</span>
              <span>&bull;</span>
              <span>{product.model.replace('-', ' ').toUpperCase()}</span>
              <span>&bull;</span>
              <span>{product.category}</span>
            </div>

            {/* Title */}
            <h1 className="text-xl sm:text-2xl font-bold text-brand-primary dark:text-white leading-tight">
              {language === 'ar' ? product.nameAr : product.name}
            </h1>

            {/* Ratings & Reviews Count */}
            <div className="flex items-center gap-3">
              <div className="flex items-center text-brand-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating) 
                        ? 'fill-brand-gold stroke-brand-gold' 
                        : 'stroke-brand-gold opacity-40'
                    }`} 
                  />
                ))}
              </div>
              <span className="text-xs text-slate-500 font-semibold">
                {product.rating} ({product.reviewCount} {t('product.reviews')})
              </span>
            </div>
          </div>

          {/* Pricing Block */}
          <div className="flex items-center gap-4 bg-slate-50 dark:bg-white/[0.01] p-4 border border-slate-100 dark:border-white/5 rounded-card">
            <span className="text-2xl font-extrabold text-brand-accent dark:text-white">
              {product.price.toFixed(2)} {t('common.currency')}
            </span>
            {product.originalPrice && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-400 line-through">
                  {product.originalPrice.toFixed(2)} {t('common.currency')}
                </span>
                <Badge variant="danger">
                  SAVE {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                </Badge>
              </div>
            )}
          </div>

          {/* Color Circle Picker */}
          <div className="flex flex-col gap-2.5">
            <h4 className="text-xs font-bold text-brand-primary dark:text-white uppercase tracking-wider">
              {t('product.color')}: <span className="text-brand-accent">{selectedColor}</span>
            </h4>
            <div className="flex items-center gap-3.5">
              {product.colors.map((color) => {
                const isSelected = selectedColor === color;
                return (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${
                      isSelected ? 'border-brand-accent scale-105 shadow-md' : 'border-transparent'
                    }`}
                  >
                    <span
                      className="w-6 h-6 rounded-full border border-slate-200/40"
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
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action: Quantity + Add To Cart */}
          <div className="flex flex-wrap items-center gap-4 mt-2">
            {product.stock > 0 ? (
              <>
                {/* Quantity picker */}
                <div className="flex items-center gap-3 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-btn p-1.5">
                  <button
                    onClick={handleDecrement}
                    className="p-2 rounded bg-white hover:bg-slate-100 dark:bg-brand-surface-dark dark:hover:bg-white/5 text-brand-primary dark:text-white transition-colors cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-sm font-bold w-6 text-center text-brand-primary dark:text-white">
                    {quantity}
                  </span>
                  <button
                    onClick={handleIncrement}
                    className="p-2 rounded bg-white hover:bg-slate-100 dark:bg-brand-surface-dark dark:hover:bg-white/5 text-brand-primary dark:text-white transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Add to Cart button */}
                <Button
                  onClick={handleAddToCart}
                  variant="accent"
                  className="flex-1 font-bold py-3.5 uppercase min-w-[180px]"
                  leftIcon={<ShoppingCart className="w-4 h-4" />}
                >
                  {t('common.addToCart')}
                </Button>
              </>
            ) : (
              <Button
                variant="outline"
                className="w-full font-bold py-3.5 cursor-not-allowed"
                disabled
              >
                {t('common.outOfStock')}
              </Button>
            )}
          </div>

          {/* Shipping warranty details */}
          <div className="grid grid-cols-2 gap-4 border-t border-slate-100 dark:border-white/5 pt-4 mt-2 text-xs text-slate-500">
            <div className="flex items-start gap-2.5">
              <Truck className="w-4 h-4 text-brand-accent flex-shrink-0" />
              <div>
                <h5 className="font-bold text-brand-primary dark:text-white">Express Delivery</h5>
                <p className="text-[10px] text-slate-400 mt-0.5">3-5 working days delivery</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Shield className="w-4 h-4 text-brand-gold flex-shrink-0" />
              <div>
                <h5 className="font-bold text-brand-primary dark:text-white">Official Warranty</h5>
                <p className="text-[10px] text-slate-400 mt-0.5">{product.warranty}</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Tech Specifications and reviews bottom panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-4">
        {/* Specs Table (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-brand-primary dark:text-white pb-2 border-b border-slate-100 dark:border-white/5">
            {t('product.specs')}
          </h3>
          <div className="border border-slate-100 dark:border-white/5 rounded-card overflow-hidden">
            <table className="w-full text-xs text-left rtl:text-right">
              <tbody>
                <tr className="bg-slate-50 dark:bg-white/[0.01] border-b border-slate-100 dark:border-white/5">
                  <td className="px-4 py-3.5 font-bold text-brand-primary dark:text-white w-1/3">{t('product.material')}</td>
                  <td className="px-4 py-3.5 text-slate-500 dark:text-slate-300">{product.material}</td>
                </tr>
                <tr className="border-b border-slate-100 dark:border-white/5">
                  <td className="px-4 py-3.5 font-bold text-brand-primary dark:text-white">{t('product.weight')}</td>
                  <td className="px-4 py-3.5 text-slate-500 dark:text-slate-300">{product.weight}</td>
                </tr>
                <tr className="bg-slate-50 dark:bg-white/[0.01] border-b border-slate-100 dark:border-white/5">
                  <td className="px-4 py-3.5 font-bold text-brand-primary dark:text-white">{t('product.warranty')}</td>
                  <td className="px-4 py-3.5 text-slate-500 dark:text-slate-300">{product.warranty}</td>
                </tr>
                <tr className="border-b last:border-b-0 border-slate-100 dark:border-white/5">
                  <td className="px-4 py-3.5 font-bold text-brand-primary dark:text-white">Tags / Compatibility</td>
                  <td className="px-4 py-3.5 text-slate-500 dark:text-slate-300 flex flex-wrap gap-1.5">
                    {product.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded bg-slate-100 dark:bg-white/5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                        #{tag}
                      </span>
                    ))}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Reviews List (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-brand-primary dark:text-white pb-2 border-b border-slate-100 dark:border-white/5">
            {t('product.reviews')}
          </h3>
          <div className="flex flex-col gap-4">
            {mockReviews.map((rev) => (
              <div 
                key={rev.id} 
                className="bg-white dark:bg-brand-surface-dark border border-slate-100 dark:border-white/5 rounded-card p-4 flex flex-col gap-2 shadow-sm"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-brand-primary dark:text-white">{rev.author}</span>
                  <span className="text-slate-400">{rev.date}</span>
                </div>
                <div className="flex items-center gap-0.5 text-brand-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-3 h-3 ${
                        i < rev.rating 
                          ? 'fill-brand-gold stroke-brand-gold' 
                          : 'stroke-brand-gold opacity-40'
                      }`} 
                    />
                  ))}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
