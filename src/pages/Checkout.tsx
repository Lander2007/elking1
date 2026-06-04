import * as React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCartStore } from '../store/cartStore';
import { useUIStore } from '../store/uiStore';
import { ShippingInfo } from '../types';
import { CheckoutForm } from '../components/checkout/CheckoutForm';
import { ChevronLeft, ShoppingBag } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const language = useUIStore((state) => state.language);
  const isRTL = language === 'ar';

  const { items, getSubtotal, getTax, getTotal } = useCartStore();

  React.useEffect(() => {
    // If cart is empty, send user back to products listing page
    if (items.length === 0) {
      navigate('/products');
    }
  }, [items, navigate]);

  const handleShippingSubmit = (shippingData: ShippingInfo) => {
    navigate('/payment', { state: { shippingInfo: shippingData } });
  };

  const subtotal = getSubtotal();
  const tax = getTax();
  const total = getTotal();
  const shipping = subtotal > 100 ? 0 : 9.99;

  return (
    <div className="pb-16 pt-24 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
      {/* Back Link */}
      <div className="flex">
        <Link
          to="/products"
          className="inline-flex items-center gap-1 text-xs font-bold text-brand-accent hover:text-brand-primary dark:hover:text-white transition-colors"
        >
          <ChevronLeft className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
          <span>Back to Catalog</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Checkout Shipping Form (7 cols) */}
        <div className="lg:col-span-7">
          <CheckoutForm onSubmit={handleShippingSubmit} />
        </div>

        {/* Right Column: Checkout Item list & pricing (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6 bg-slate-50 dark:bg-white/[0.01] p-6 border border-slate-100 dark:border-white/5 rounded-card sticky top-24">
          <h3 className="text-sm font-bold uppercase tracking-wider text-brand-primary dark:text-white pb-3.5 border-b border-slate-200 dark:border-white/5 flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-brand-accent" />
            <span>Order Summary</span>
          </h3>

          {/* Items list */}
          <div className="flex flex-col gap-4 divide-y divide-slate-100 dark:divide-white/5 max-h-[260px] overflow-y-auto pr-1">
            {items.map((item, idx) => (
              <div 
                key={`${item.product.id}-${item.selectedColor}`} 
                className={`flex items-center gap-3.5 ${idx > 0 ? 'pt-4' : ''}`}
              >
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-12 h-12 object-cover rounded bg-slate-100 dark:bg-white/5 border border-slate-200/50 dark:border-white/5"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-brand-primary dark:text-white truncate">
                    {language === 'ar' ? item.product.nameAr : item.product.name}
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    Color: {item.selectedColor} &bull; Qty: {item.quantity}
                  </p>
                </div>
                <div className="text-xs font-bold text-brand-primary dark:text-white">
                  {(item.product.price * item.quantity).toFixed(2)} {t('common.currency')}
                </div>
              </div>
            ))}
          </div>

          {/* Pricing breakdowns */}
          <div className="border-t border-slate-200 dark:border-white/5 pt-4 flex flex-col gap-2.5 text-xs text-slate-500">
            <div className="flex justify-between">
              <span>{t('cart.subtotal')}</span>
              <span className="font-bold text-brand-primary dark:text-white">{subtotal.toFixed(2)} {t('common.currency')}</span>
            </div>
            <div className="flex justify-between">
              <span>{t('cart.shipping')}</span>
              <span className="font-bold text-brand-primary dark:text-white">
                {shipping === 0 ? t('cart.shippingFree') : `${shipping.toFixed(2)} ${t('common.currency')}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span>{t('cart.tax')}</span>
              <span className="font-bold text-brand-primary dark:text-white">{tax.toFixed(2)} {t('common.currency')}</span>
            </div>
            <div className="border-t border-slate-200 dark:border-white/5 my-1.5 pt-3 flex justify-between text-sm font-extrabold text-brand-primary dark:text-white">
              <span>{t('cart.total')}</span>
              <span className="text-brand-accent dark:text-white">{total.toFixed(2)} {t('common.currency')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
