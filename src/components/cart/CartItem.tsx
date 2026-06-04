import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { CartItem as CartItemType } from '../../types';
import { useCartStore } from '../../store/cartStore';
import { useUIStore } from '../../store/uiStore';

interface CartItemProps {
  item: CartItemType;
}

export const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { t } = useTranslation();
  const language = useUIStore((state) => state.language);
  const { updateQuantity, removeItem } = useCartStore();

  const handleIncrement = () => {
    updateQuantity(item.product.id, item.selectedColor, item.quantity + 1);
  };

  const handleDecrement = () => {
    updateQuantity(item.product.id, item.selectedColor, item.quantity - 1);
  };

  const handleRemove = () => {
    removeItem(item.product.id, item.selectedColor);
  };

  return (
    <div className="flex items-center gap-4 py-4 border-b border-slate-100 dark:border-white/5 last:border-b-0">
      {/* Thumbnail */}
      <img
        src={item.product.images[0]}
        alt={item.product.name}
        className="w-16 h-16 object-cover rounded-btn bg-slate-100 dark:bg-white/5 border border-slate-200/50 dark:border-white/5 flex-shrink-0"
      />

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h4 className="text-xs font-bold text-brand-primary dark:text-white truncate">
          {language === 'ar' ? item.product.nameAr : item.product.name}
        </h4>
        <p className="text-[10px] text-slate-400 mt-0.5">
          {t('product.color')}: <span className="font-semibold text-brand-accent">{item.selectedColor}</span>
        </p>
        
        {/* Quantity Controls */}
        <div className="flex items-center gap-2.5 mt-2.5">
          <button
            onClick={handleDecrement}
            className="p-1 rounded bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-brand-primary dark:text-white transition-colors cursor-pointer"
          >
            <Minus className="w-3 h-3" />
          </button>
          <span className="text-xs font-bold w-4 text-center text-brand-primary dark:text-white">
            {item.quantity}
          </span>
          <button
            onClick={handleIncrement}
            className="p-1 rounded bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-brand-primary dark:text-white transition-colors cursor-pointer"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Pricing and Delete */}
      <div className="flex flex-col items-end gap-2.5">
        <div className="text-sm font-extrabold text-brand-primary dark:text-white">
          {(item.product.price * item.quantity).toFixed(2)} {t('common.currency')}
        </div>
        <button
          onClick={handleRemove}
          className="text-slate-400 hover:text-rose-500 transition-colors p-1 rounded-full hover:bg-rose-500/10 cursor-pointer"
          title={t('cart.itemRemoved')}
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
