import * as React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useUIStore } from '../../store/uiStore';
import { useAuthStore } from '../../store/authStore';
import { MODELS, BRANDS } from '../../lib/mockData';
import { Drawer } from '../ui/Drawer';
import { Sun, Moon, Globe, LogIn, LogOut, LayoutDashboard, ShieldCheck, ChevronDown, Smartphone } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { t } = useTranslation();
  const { isSidebarOpen, setSidebarOpen, theme, setTheme, language, setLanguage } = useUIStore();
  const { user, isAuthenticated, logout } = useAuthStore();
  const [openBrand, setOpenBrand] = React.useState<string | null>(null);

  const toggleBrand = (brandId: string) => {
    setOpenBrand(openBrand === brandId ? null : brandId);
  };

  const handleLanguageChange = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  const handleThemeChange = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <Drawer
      isOpen={isSidebarOpen}
      onClose={() => setSidebarOpen(false)}
      title={t('common.storeName')}
      anchor="left"
    >
      <div className="flex flex-col gap-6 h-full justify-between pb-8">
        <div className="flex flex-col gap-4">
          {/* Main Links */}
          <Link
            to="/"
            onClick={() => setSidebarOpen(false)}
            className="text-md font-bold text-brand-primary dark:text-white hover:text-brand-accent transition-colors py-2 border-b border-slate-100 dark:border-white/5"
          >
            {t('common.home')}
          </Link>
          
          <Link
            to="/products"
            onClick={() => setSidebarOpen(false)}
            className="text-md font-bold text-brand-primary dark:text-white hover:text-brand-accent transition-colors py-2 border-b border-slate-100 dark:border-white/5"
          >
            {t('nav.allProducts')}
          </Link>

          {/* Brands list in accordion style */}
          <div className="flex flex-col gap-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 py-1">
              {t('common.brands')}
            </h4>
            
            {BRANDS.map((brand) => {
              const brandModels = MODELS[brand.id as keyof typeof MODELS] || [];
              const isOpen = openBrand === brand.id;

              return (
                <div key={brand.id} className="flex flex-col">
                  <button
                    onClick={() => toggleBrand(brand.id)}
                    className="flex items-center justify-between py-2 text-sm font-semibold text-brand-primary dark:text-white hover:text-brand-accent transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-brand-accent" />
                      {language === 'ar' ? brand.nameAr : brand.name}
                    </span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {isOpen && (
                    <div className="flex flex-col pl-6 pr-2 py-1 gap-1 border-l border-slate-100 dark:border-white/5 ml-2 rtl:pl-2 rtl:pr-6 rtl:ml-0 rtl:mr-2 rtl:border-l-0 rtl:border-r">
                      {brandModels.map((model) => (
                        <Link
                          key={model.id}
                          to={`/brand/${brand.id}/${model.id}`}
                          onClick={() => setSidebarOpen(false)}
                          className="py-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-brand-accent transition-colors"
                        >
                          {language === 'ar' ? model.nameAr : model.name}
                        </Link>
                      ))}
                      <Link
                        to={`/brand/${brand.id}`}
                        onClick={() => setSidebarOpen(false)}
                        className="py-1.5 text-xs font-semibold text-brand-gold hover:text-brand-accent transition-colors"
                      >
                        {t('common.all')}
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Admin routes if authenticated */}
          {isAuthenticated && user?.role === 'admin' && (
            <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-slate-100 dark:border-white/5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-gold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                {t('common.admin')}
              </h4>
              <Link
                to="/admin"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-2 py-1.5 text-sm font-medium text-brand-primary dark:text-white hover:text-brand-accent transition-colors"
              >
                <LayoutDashboard className="w-4 h-4" />
                {t('nav.dashboard')}
              </Link>
              <Link
                to="/admin/products"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-2 py-1.5 text-sm font-medium text-brand-primary dark:text-white hover:text-brand-accent transition-colors"
              >
                {t('nav.products')}
              </Link>
              <Link
                to="/admin/orders"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-2 py-1.5 text-sm font-medium text-brand-primary dark:text-white hover:text-brand-accent transition-colors"
              >
                {t('nav.orders')}
              </Link>
            </div>
          )}
        </div>

        {/* Bottom controls */}
        <div className="flex flex-col gap-4 pt-4 border-t border-slate-100 dark:border-white/5">
          {/* Theme & Language Toggles */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleThemeChange}
              className="flex items-center justify-center gap-2 p-2.5 rounded-btn bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors text-xs font-semibold cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-brand-gold animate-spin-slow" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-brand-accent" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>
            
            <button
              onClick={handleLanguageChange}
              className="flex items-center justify-center gap-2 p-2.5 rounded-btn bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors text-xs font-semibold cursor-pointer"
            >
              <Globe className="w-4 h-4 text-brand-accent" />
              <span>{language === 'en' ? 'العربية' : 'English'}</span>
            </button>
          </div>

          {/* Authentication Action */}
          {isAuthenticated ? (
            <button
              onClick={() => {
                logout();
                setSidebarOpen(false);
              }}
              className="flex items-center justify-center gap-2 py-3 rounded-btn border border-rose-500/30 text-rose-500 hover:bg-rose-500/10 transition-colors text-sm font-bold w-full cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout ({user?.name})</span>
            </button>
          ) : (
            <Link
              to="/admin"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center justify-center gap-2 py-3 rounded-btn bg-brand-primary text-white dark:bg-white dark:text-brand-primary hover:opacity-90 transition-opacity text-sm font-bold w-full"
            >
              <LogIn className="w-4 h-4" />
              <span>Admin Login</span>
            </Link>
          )}
        </div>
      </div>
    </Drawer>
  );
};
