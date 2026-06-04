import * as React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useUIStore } from '../../store/uiStore';
import { Smartphone, Mail, Send, Award, ShieldAlert, CreditCard } from 'lucide-react';
import { Button } from '../ui/Button';

export const Footer: React.FC = () => {
  const { t } = useTranslation();
  const { language, showToast } = useUIStore();
  const [email, setEmail] = React.useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    showToast(
      language === 'ar' ? 'تم الاشتراك بنجاح في النشرة البريدية!' : 'Successfully subscribed to the newsletter!',
      'success'
    );
    setEmail('');
  };

  return (
    <footer className="bg-brand-primary text-slate-300 dark:bg-brand-surface-dark border-t border-slate-900 dark:border-white/5 pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800 dark:border-white/5">
        
        {/* About column */}
        <div className="flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-2.5 text-white font-bold text-xl uppercase tracking-wider">
            <div className="w-8 h-8 rounded-btn bg-brand-accent flex items-center justify-center">
              <span className="text-white font-extrabold text-lg">K</span>
            </div>
            <span>{t('common.storeName')}</span>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed">
            {t('home.heroSubtitle')}
          </p>
          
          <div className="flex items-center gap-4 mt-2">
            <span className="text-xs font-semibold text-brand-gold flex items-center gap-1">
              <Award className="w-4 h-4" /> Official Brand Warranty
            </span>
          </div>
        </div>

        {/* Shop categories columns */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 dark:border-white/5 pb-2">
            {t('common.brands')}
          </h4>
          <ul className="flex flex-col gap-2.5 text-sm">
            <li>
              <Link to="/brand/iphone" className="hover:text-brand-accent transition-colors">
                {t('nav.iphoneAccessories')}
              </Link>
            </li>
            <li>
              <Link to="/brand/samsung" className="hover:text-brand-accent transition-colors">
                {t('nav.samsungAccessories')}
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-brand-accent transition-colors">
                {t('nav.allProducts')}
              </Link>
            </li>
          </ul>
        </div>

        {/* Info columns */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 dark:border-white/5 pb-2">
            King-Store
          </h4>
          <ul className="flex flex-col gap-2.5 text-sm">
            <li>
              <Link to="/admin" className="hover:text-brand-accent transition-colors flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-brand-gold" />
                {t('common.admin')}
              </Link>
            </li>
            <li>
              <span className="text-slate-400 text-xs">Customer Support:</span>
              <p className="font-semibold text-white text-xs mt-0.5">support@kingstore.com</p>
            </li>
            <li>
              <span className="text-slate-400 text-xs">Location:</span>
              <p className="font-semibold text-white text-xs mt-0.5">Riyadh, Saudi Arabia / Dubai, UAE</p>
            </li>
          </ul>
        </div>

        {/* Newsletter column */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 dark:border-white/5 pb-2">
            Newsletter
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Subscribe to get notifications on new arrivals, price drops and premium cases.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2 mt-2">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 rtl:right-3 rtl:left-auto" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full pl-9 pr-3 py-2.5 text-xs bg-slate-800 dark:bg-white/5 border border-slate-700 dark:border-white/10 rounded-btn text-white focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent/30 outline-none rtl:pr-9 rtl:pl-3"
                required
              />
            </div>
            <Button
              type="submit"
              variant="accent"
              size="sm"
              className="px-3"
              leftIcon={<Send className="w-3.5 h-3.5" />}
            />
          </form>
        </div>

      </div>

      {/* Footer bottom */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-slate-500">
          &copy; {new Date().getFullYear()} King-Store. Created with React 19, TypeScript, and Tailwind CSS v4. All rights reserved.
        </p>
        <div className="flex items-center gap-3.5 text-slate-500">
          <CreditCard className="w-5 h-5 text-slate-400" />
          <span className="text-xs">Visa / MasterCard / PayPal / Cash on Delivery</span>
        </div>
      </div>
    </footer>
  );
};
