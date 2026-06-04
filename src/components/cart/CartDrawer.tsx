import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { useUIStore } from '../../store/uiStore';
import { useCartStore } from '../../store/cartStore';
import { Drawer } from '../ui/Drawer';
import { CartItem } from './CartItem';
import { CartSummary } from './CartSummary';
import { ShoppingBag } from 'lucide-react';
import { Button } from '../ui/Button';

export const CartDrawer: React.FC = () => {
  const { t } = useTranslation();
  const { isCartOpen, setCartOpen } = useUIStore();
  const { items } = useCartStore();

  const handleClose = () => setCartOpen(false);

  return (
    <Drawer
      isOpen={isCartOpen}
      onClose={handleClose}
      title={t('cart.title')}
      anchor="right"
    >
      <div className="flex flex-col h-full justify-between pb-4">
        {items.length === 0 ? (
          /* Empty Cart View */
          <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center py-12">
            <div className="p-4 rounded-full bg-slate-50 dark:bg-white/5 text-slate-400 dark:text-slate-500 animate-pulse">
              <ShoppingBag className="w-12 h-12" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-brand-primary dark:text-white">
                {t('cart.empty')}
              </h4>
              <p className="text-xs text-slate-400 mt-1 max-w-[240px]">
                Browse our high-end screen protectors, kevlar cases and charging accessories.
              </p>
            </div>
            <Button
              onClick={handleClose}
              variant="outline"
              size="sm"
              className="mt-2"
            >
              {t('cart.continueShopping')}
            </Button>
          </div>
        ) : (
          /* Scrollable Items list */
          <div className="flex-1 flex flex-col justify-between overflow-hidden">
            <div className="flex-1 overflow-y-auto pr-1">
              <div className="flex flex-col gap-2">
                {items.map((item) => (
                  <CartItem 
                    key={`${item.product.id}-${item.selectedColor}`} 
                    item={item} 
                  />
                ))}
              </div>
            </div>

            {/* Cart Summary Card */}
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-white/5 flex-shrink-0">
              <CartSummary />
            </div>
          </div>
        )}
      </div>
    </Drawer>
  );
};
