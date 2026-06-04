import * as React from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Order } from '../types';
import { Button } from '../components/ui/Button';
import { useUIStore } from '../store/uiStore';
import { CheckCircle2, ShoppingBag, MapPin, ClipboardCheck, ArrowRight } from 'lucide-react';

export const OrderConfirm: React.FC = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const language = useUIStore((state) => state.language);
  const isRTL = language === 'ar';

  const order = React.useMemo(() => {
    const state = location.state as { order?: Order } | null;
    return state?.order;
  }, [location.state]);

  React.useEffect(() => {
    // If order details are missing, redirect to home
    if (!order) {
      navigate('/');
    }
  }, [order, navigate]);

  if (!order) return null;

  return (
    <div className="pb-16 pt-24 max-w-3xl mx-auto w-full px-4 sm:px-6 flex flex-col items-center gap-8 text-center animate-fadeIn">
      {/* Success Icon */}
      <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center animate-bounce-slow">
        <CheckCircle2 className="w-10 h-10" />
      </div>

      <div className="flex flex-col gap-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-primary dark:text-white uppercase tracking-wider">
          {t('checkout.orderSuccess')}
        </h1>
        <p className="text-xs text-slate-400 max-w-sm">
          {t('checkout.orderSuccessDesc')}
        </p>
      </div>

      {/* Order Info block */}
      <div className="w-full bg-white dark:bg-brand-surface-dark border border-slate-100 dark:border-white/5 rounded-card p-6 flex flex-col gap-6 text-left shadow-card">
        {/* Row 1: ID & Total */}
        <div className="grid grid-cols-2 gap-4 pb-4 border-b border-slate-100 dark:border-white/5 text-xs">
          <div className="flex flex-col gap-1">
            <span className="text-slate-400 font-bold uppercase">Order Reference</span>
            <span className="font-extrabold text-brand-primary dark:text-white text-sm">{order.id}</span>
          </div>
          <div className="flex flex-col gap-1 items-end">
            <span className="text-slate-400 font-bold uppercase">Amount Charged</span>
            <span className="font-extrabold text-brand-accent dark:text-white text-sm">
              {order.total.toFixed(2)} {t('common.currency')}
            </span>
          </div>
        </div>

        {/* Row 2: Items list */}
        <div className="flex flex-col gap-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-brand-primary dark:text-white flex items-center gap-1.5">
            <ShoppingBag className="w-4 h-4 text-brand-accent" />
            Items Ordered
          </h4>
          
          <div className="flex flex-col gap-3.5 text-xs">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between gap-3 text-slate-600 dark:text-slate-300">
                <span className="truncate max-w-[280px]">
                  {language === 'ar' ? item.product.nameAr : item.product.name}
                  <span className="text-[10px] text-slate-400 block mt-0.5">
                    Color: {item.selectedColor} &bull; Qty: {item.quantity}
                  </span>
                </span>
                <span className="font-bold text-brand-primary dark:text-white flex-shrink-0">
                  {(item.product.price * item.quantity).toFixed(2)} {t('common.currency')}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Row 3: Shipping Summary */}
        <div className="flex flex-col gap-3 pt-4 border-t border-slate-100 dark:border-white/5 text-xs">
          <h4 className="text-xs font-bold uppercase tracking-wider text-brand-primary dark:text-white flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-brand-accent" />
            Shipping Destination
          </h4>
          <div className="text-slate-600 dark:text-slate-300 flex flex-col gap-1 leading-relaxed">
            <p className="font-bold text-brand-primary dark:text-white">{order.shipping.fullName}</p>
            <p>{order.shipping.address}</p>
            <p>{order.shipping.city}, {order.shipping.zipCode}, {order.shipping.country}</p>
            <p className="text-slate-400 text-[10px] mt-1">Delivery expected in 3 to 5 business days via premium courier.</p>
          </div>
        </div>
      </div>

      {/* Return Buttons */}
      <div className="flex flex-wrap items-center gap-4 justify-center">
        <Button
          onClick={() => navigate('/products')}
          variant="accent"
          className="font-bold uppercase py-3.5"
          rightIcon={<ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />}
        >
          {t('cart.continueShopping')}
        </Button>
        <Link
          to="/"
          className="text-xs font-bold text-slate-400 hover:text-brand-accent transition-colors"
        >
          Go back to Homepage
        </Link>
      </div>

    </div>
  );
};
