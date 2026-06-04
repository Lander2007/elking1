import * as React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useUIStore } from '../../store/uiStore';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';
import { MegaMenu } from './MegaMenu';
import { SearchBar } from '../search/SearchBar';
import { 
  ShoppingBag, 
  Menu, 
  Sun, 
  Moon, 
  Globe, 
  ShieldAlert, 
  ShieldCheck 
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  const { 
    theme, 
    setTheme, 
    language, 
    setLanguage, 
    setSidebarOpen, 
    setCartOpen 
  } = useUIStore();
  
  const cartItemsCount = useCartStore((state) => state.getItemsCount());
  const { user, isAuthenticated } = useAuthStore();
  
  const [showMegaMenu, setShowMegaMenu] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  // Monitor page scrolling to add background blur effect
  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLanguageToggle = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  const handleThemeToggle = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/80 dark:bg-brand-surface-dark/80 backdrop-blur-md shadow-card border-b border-slate-100 dark:border-white/5 py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Left Side: Mobile Menu Button + Logo */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-btn text-brand-primary dark:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <Link 
            to="/" 
            className="flex items-center gap-2 text-brand-primary dark:text-white font-bold text-xl uppercase tracking-wider"
          >
            <div className="w-8 h-8 rounded-btn bg-brand-accent flex items-center justify-center">
              <span className="text-white font-extrabold text-lg">K</span>
            </div>
            <span className="hidden sm:inline font-display">{t('common.storeName')}</span>
          </Link>
        </div>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 font-semibold text-sm">
          <Link 
            to="/" 
            className="text-brand-primary/80 dark:text-white/80 hover:text-brand-accent dark:hover:text-brand-accent transition-colors"
          >
            {t('common.home')}
          </Link>
          
          <div 
            className="relative z-50"
            onMouseEnter={() => setShowMegaMenu(true)}
            onMouseLeave={() => setShowMegaMenu(false)}
          >
            <button 
              className="text-brand-primary/80 dark:text-white/80 hover:text-brand-accent dark:hover:text-brand-accent transition-colors flex items-center gap-1 py-4 cursor-pointer"
            >
              <span>{t('common.brands')}</span>
            </button>
            
            {showMegaMenu && <MegaMenu onClose={() => setShowMegaMenu(false)} />}
          </div>
          
          <Link 
            to="/products" 
            className="text-brand-primary/80 dark:text-white/80 hover:text-brand-accent dark:hover:text-brand-accent transition-colors"
          >
            {t('nav.allProducts')}
          </Link>
        </nav>

        {/* Search Bar in Navbar */}
        <div className="hidden md:block flex-1 max-w-md mx-4">
          <SearchBar />
        </div>

        {/* Right Side: Language, Theme, Admin, Cart */}
        <div className="flex items-center gap-1 sm:gap-2">
          
          {/* Search Button for Mobile */}
          <button
            onClick={() => navigate('/products')}
            className="md:hidden p-2 rounded-btn text-brand-primary dark:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.604 10.604z" />
            </svg>
          </button>

          {/* Language Switcher */}
          <button
            onClick={handleLanguageToggle}
            className="hidden sm:flex items-center gap-1.5 p-2 rounded-btn text-brand-primary dark:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors text-xs font-bold cursor-pointer"
            title="Switch Language"
          >
            <Globe className="w-4 h-4 text-brand-accent" />
            <span>{language === 'en' ? 'AR' : 'EN'}</span>
          </button>

          {/* Theme Toggler */}
          <button
            onClick={handleThemeToggle}
            className="p-2 rounded-btn text-brand-primary dark:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
            title="Toggle Light/Dark Mode"
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-brand-gold" />
            ) : (
              <Moon className="w-5 h-5 text-brand-accent" />
            )}
          </button>

          {/* Admin panel redirect */}
          {isAuthenticated && user?.role === 'admin' ? (
            <Link
              to="/admin"
              className="p-2 rounded-btn text-brand-gold hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
              title="Admin Dashboard"
            >
              <ShieldCheck className="w-5 h-5" />
            </Link>
          ) : (
            <Link
              to="/admin"
              className="p-2 rounded-btn text-slate-400 hover:text-brand-primary dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
              title="Admin Login"
            >
              <ShieldAlert className="w-5 h-5" />
            </Link>
          )}

          {/* Cart sliding button */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative p-2.5 rounded-btn bg-brand-primary text-white dark:bg-white dark:text-brand-primary hover:opacity-95 transition-opacity flex items-center justify-center gap-2 cursor-pointer"
            title={t('common.cart')}
          >
            <ShoppingBag className="w-4 h-4" />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-brand-gold text-brand-primary text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce-slow">
                {cartItemsCount}
              </span>
            )}
          </button>

        </div>
      </div>
    </header>
  );
};
