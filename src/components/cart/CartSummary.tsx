import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCartStore } from '../../store/cartStore';
import { useUIStore } from '../../store/uiStore';
import { Button } from '../ui/Button';
import { ShoppingBag, ArrowRight } from 'lucide-react';

export const CartSummary: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { getSubtotal, getTax, getTotal } = useCartStore();
  const { setCartOpen, language } = useUIStore();

  const subtotal = getSubtotal();
  const tax = getTax();
  const total = getTotal();
  const shipping = subtotal > 100 ? 0 : 9.99;
  
  // Progress bar to free shipping threshold ($100)
  const freeShippingProgress = Math.min((subtotal / 100) * 100, 100);
  const remainingForFreeShipping = Math.max(100 - subtotal, 0);

  const handleCheckoutRedirect = () => {
    setCartOpen(false);
    navigate('/checkout');
  };

  if (subtotal === 0) return null;

  return (
    <div className="flex flex-col gap-4 bg-slate-50 dark:bg-white/[0.01] p-4 rounded-card border border-slate-100 dark:border-white/5">
      {/* Free Shipping Progress Alert */}
      {subtotal < 100 ? (
        <div className="flex flex-col gap-2">
          <p className="text-[11px] text-slate-500">
            {language === 'ar' 
              ? `أضف بقيمة ${remainingForFreeShipping.toFixed(2)} ${t('common.currency')} أخرى للحصول على شحن مجاني!` 
              : `Add ${remainingForFreeShipping.toFixed(2)} ${t('common.currency')} more for Free Shipping!`}
          </p>
          <div className="w-full h-1.5 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
            <div 
              style={{ width: `${freeShippingProgress}%` }}
              className="h-full bg-brand-gold rounded-full transition-all duration-500"
            />
          </div>
        </div>
      ) : (
        <div className="p-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold rounded text-center">
          🎉 {language === 'ar' ? 'لقد حصلت على شحن مجاني!' : 'You unlocked Free Global Shipping!'}
        </div>
      )}

      {/* Pricing Lines */}
      <div className="flex flex-col gap-2 text-xs pt-2">
        <div className="flex items-center justify-between text-slate-500">
          <span>{t('cart.subtotal')}</span>
          <span className="font-semibold text-brand-primary dark:text-white">
            {subtotal.toFixed(2)} {t('common.currency')}
          </span>
        </div>
        <div className="flex items-center justify-between text-slate-500">
          <span>{t('cart.shipping')}</span>
          <span className="font-semibold text-brand-primary dark:text-white">
            {shipping === 0 ? t('cart.shippingFree') : `${shipping.toFixed(2)} ${t('common.currency')}`}
          </span>
        </div>
        <div className="flex items-center justify-between text-slate-500">
          <span>{t('cart.tax')}</span>
          <span className="font-semibold text-brand-primary dark:text-white">
            {tax.toFixed(2)} {t('common.currency')}
          </span>
        </div>
        
        <div className="border-t border-slate-200 dark:border-white/10 my-2 pt-2 flex items-center justify-between text-sm font-extrabold text-brand-primary dark:text-white">
          <span>{t('cart.total')}</span>
          <span className="text-md text-brand-accent dark:text-white">
            {total.toFixed(2)} {t('common.currency')}
          </span>
        </div>
      </div>

      {/* Checkout Button */}
      <Button
        onClick={handleCheckoutRedirect}
        variant="accent"
        className="w-full font-bold uppercase py-3"
        rightIcon={<ArrowRight className={`w-4 h-4 ${language === 'ar' ? 'rotate-180' : ''}`} />}
      >
        {t('cart.checkout')}
      </Button>
    </div>
  );
};
