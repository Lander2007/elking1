import * as React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useUIStore } from '../store/uiStore';
import { Product } from '../types';
import { ProductGrid } from '../components/product/ProductGrid';
import { Button } from '../components/ui/Button';
import { ArrowRight, ShieldCheck, Truck, ShieldAlert, Award, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export const Home: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const language = useUIStore((state) => state.language);
  const isRTL = language === 'ar';

  // Fetch featured accessories
  const { data: featuredProducts = [], isLoading } = useQuery<Product[]>({
    queryKey: ['featuredProducts'],
    queryFn: async () => {
      const res = await fetch('/api/products?featured=true');
      if (!res.ok) throw new Error('Failed to load featured products');
      return res.json();
    }
  });

  return (
    <div className="flex flex-col gap-16 pb-16 pt-20">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden rounded-card bg-brand-primary text-white dark:bg-brand-surface-dark border border-slate-900 dark:border-white/5 py-20 px-6 sm:px-12 lg:px-20 shadow-card">
        {/* Holographic blur spheres */}
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-brand-accent/20 blur-3xl" />
        <div className="absolute -bottom-36 -right-36 w-96 h-96 rounded-full bg-brand-gold/15 blur-3xl animate-pulse" />

        <div className="relative z-10 max-w-2xl flex flex-col items-start gap-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-accent/15 border border-brand-accent/30 text-xs font-bold tracking-wider text-brand-accent uppercase"
          >
            <SparklesIcon className="w-3.5 h-3.5 text-brand-gold" />
            <span>Premium Protection Only</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight uppercase font-display"
          >
            {t('home.heroTitle')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg"
          >
            {t('home.heroSubtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 mt-2"
          >
            <Button
              onClick={() => navigate('/products')}
              variant="accent"
              className="font-bold py-3.5 uppercase"
              rightIcon={<ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />}
            >
              {t('home.shopNow')}
            </Button>
            <Link
              to="/brand/iphone"
              className="text-xs font-bold text-brand-gold hover:text-white transition-colors"
            >
              Explore iPhone accessories
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. Benefit Badges */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto w-full px-4">
        <div className="flex gap-4 p-5 bg-white dark:bg-brand-surface-dark border border-slate-100 dark:border-white/5 rounded-card shadow-card">
          <div className="p-3 bg-brand-accent/10 rounded-btn text-brand-accent h-fit">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-brand-primary dark:text-white">
              {t('home.freeShipping')}
            </h4>
            <p className="text-xs text-slate-400 mt-1">
              {t('home.freeShippingDesc')}
            </p>
          </div>
        </div>

        <div className="flex gap-4 p-5 bg-white dark:bg-brand-surface-dark border border-slate-100 dark:border-white/5 rounded-card shadow-card">
          <div className="p-3 bg-brand-gold/10 rounded-btn text-brand-gold h-fit">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-brand-primary dark:text-white">
              {t('home.securePayment')}
            </h4>
            <p className="text-xs text-slate-400 mt-1">
              {t('home.securePaymentDesc')}
            </p>
          </div>
        </div>

        <div className="flex gap-4 p-5 bg-white dark:bg-brand-surface-dark border border-slate-100 dark:border-white/5 rounded-card shadow-card">
          <div className="p-3 bg-brand-accent/10 rounded-btn text-brand-accent h-fit">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-brand-primary dark:text-white">
              {t('home.warranty')}
            </h4>
            <p className="text-xs text-slate-400 mt-1">
              {t('home.warrantyDesc')}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Brands Navigation */}
      <section className="flex flex-col gap-6 max-w-7xl mx-auto w-full px-4">
        <div className="flex flex-col gap-1.5 items-center text-center">
          <h2 className="text-xl sm:text-2xl font-extrabold text-brand-primary dark:text-white uppercase tracking-wider">
            {t('home.exploreBrands')}
          </h2>
          <p className="text-xs text-slate-400">
            Pick your device brand to see tailored high-end components.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Samsung */}
          <Link
            to="/brand/samsung"
            className="group relative h-[220px] rounded-card overflow-hidden border border-slate-100 dark:border-white/5 flex items-end p-8 bg-slate-900 shadow-card cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent z-10" />
            <img
              src="https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=800"
              alt="Samsung Accessories"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out opacity-60"
            />
            <div className="relative z-20 flex flex-col gap-1.5 items-start">
              <span className="text-[10px] font-extrabold tracking-widest text-brand-gold uppercase">
                Ultra Series
              </span>
              <h3 className="text-xl font-bold text-white uppercase tracking-wider">
                Samsung accessories
              </h3>
              <span className="text-xs text-slate-300 flex items-center gap-1 mt-1 font-semibold group-hover:text-brand-accent transition-colors">
                Explore Products <ArrowRight className={`w-3.5 h-3.5 ${isRTL ? 'rotate-180' : ''}`} />
              </span>
            </div>
          </Link>

          {/* iPhone */}
          <Link
            to="/brand/iphone"
            className="group relative h-[220px] rounded-card overflow-hidden border border-slate-100 dark:border-white/5 flex items-end p-8 bg-slate-900 shadow-card cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent z-10" />
            <img
              src="https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?q=80&w=800"
              alt="iPhone Accessories"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out opacity-60"
            />
            <div className="relative z-20 flex flex-col gap-1.5 items-start">
              <span className="text-[10px] font-extrabold tracking-widest text-brand-gold uppercase">
                Pro & Pro Max
              </span>
              <h3 className="text-xl font-bold text-white uppercase tracking-wider">
                iPhone accessories
              </h3>
              <span className="text-xs text-slate-300 flex items-center gap-1 mt-1 font-semibold group-hover:text-brand-accent transition-colors">
                Explore Products <ArrowRight className={`w-3.5 h-3.5 ${isRTL ? 'rotate-180' : ''}`} />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 4. Featured Accessories Grid */}
      <section className="flex flex-col gap-6 max-w-7xl mx-auto w-full px-4">
        <div className="flex items-end justify-between border-b border-slate-100 dark:border-white/5 pb-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl sm:text-2xl font-extrabold text-brand-primary dark:text-white uppercase tracking-wider">
              {t('home.featuredTitle')}
            </h2>
            <p className="text-xs text-slate-400">
              {t('home.featuredSubtitle')}
            </p>
          </div>
          <Link
            to="/products"
            className="text-xs font-bold text-brand-accent hover:text-brand-primary dark:hover:text-white transition-colors flex items-center gap-1"
          >
            <span>See All Products</span>
            <ArrowRight className={`w-3.5 h-3.5 ${isRTL ? 'rotate-180' : ''}`} />
          </Link>
        </div>

        <ProductGrid products={featuredProducts} isLoading={isLoading} />
      </section>

    </div>
  );
};

// Simple visual spark helper
const SparklesIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9.813 15.904L9 21l-.813-5.096L3 15l5.096-.813L9 9l.813 5.187L15 15l-5.187.813zM18.063 8.063L17.25 12l-.813-3.937L12.5 7.5l3.937-.813L17.25 3l.813 3.688L22 7.5l-3.937.813z"
    />
  </svg>
);
