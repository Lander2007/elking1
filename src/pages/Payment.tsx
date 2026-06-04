import * as React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ShippingInfo } from '../types';
import { PaymentForm } from '../components/checkout/PaymentForm';
import { useUIStore } from '../store/uiStore';
import { ChevronLeft, MapPin, Phone, Mail } from 'lucide-react';

export const Payment: React.FC = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const language = useUIStore((state) => state.language);
  const isRTL = language === 'ar';

  const shippingInfo = React.useMemo(() => {
    const state = location.state as { shippingInfo?: ShippingInfo } | null;
    return state?.shippingInfo;
  }, [location.state]);

  React.useEffect(() => {
    // If shipping info is missing, redirect back to checkout
    if (!shippingInfo) {
      navigate('/checkout');
    }
  }, [shippingInfo, navigate]);

  if (!shippingInfo) return null;

  return (
    <div className="pb-16 pt-24 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
      {/* Back Link */}
      <div className="flex">
        <Link
          to="/checkout"
          className="inline-flex items-center gap-1 text-xs font-bold text-brand-accent hover:text-brand-primary dark:hover:text-white transition-colors"
        >
          <ChevronLeft className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
          <span>Back to Shipping</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Payment selector Form (7 cols) */}
        <div className="lg:col-span-7">
          <PaymentForm shippingInfo={shippingInfo} />
        </div>

        {/* Right Column: Address details card (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6 bg-slate-50 dark:bg-white/[0.01] p-6 border border-slate-100 dark:border-white/5 rounded-card sticky top-24 text-xs">
          <h3 className="text-sm font-bold uppercase tracking-wider text-brand-primary dark:text-white pb-3.5 border-b border-slate-200 dark:border-white/5 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-brand-accent" />
            <span>Shipping Destination</span>
          </h3>

          <div className="flex flex-col gap-3 text-slate-600 dark:text-slate-300">
            <div className="text-sm font-bold text-brand-primary dark:text-white">
              {shippingInfo.fullName}
            </div>
            
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              <span>{shippingInfo.email}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              <span>{shippingInfo.phone}</span>
            </div>

            <div className="flex items-start gap-2 pt-2 border-t border-slate-100 dark:border-white/5 mt-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
              <div>
                <p>{shippingInfo.address}</p>
                <p>{shippingInfo.city}, {shippingInfo.zipCode}</p>
                <p className="font-semibold text-brand-primary dark:text-white mt-1">{shippingInfo.country}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
