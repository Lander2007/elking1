import * as React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../../store/authStore';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  ClipboardList, 
  LogOut, 
  User 
} from 'lucide-react';

export const AdminSidebar: React.FC = () => {
  const { t } = useTranslation();
  const { user, logout } = useAuthStore();

  return (
    <aside className="w-full lg:w-64 bg-white dark:bg-brand-surface-dark border border-slate-100 dark:border-white/5 rounded-card p-5 flex flex-col justify-between gap-8 h-auto lg:h-[calc(100vh-120px)] lg:sticky lg:top-24">
      {/* Upper links */}
      <div className="flex flex-col gap-6">
        {/* User Card */}
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-white/5">
          <div className="w-10 h-10 rounded-full bg-brand-accent/10 flex items-center justify-center text-brand-accent">
            <User className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h4 className="text-xs font-bold text-brand-primary dark:text-white truncate">
              {user?.name || 'Administrator'}
            </h4>
            <p className="text-[9px] font-bold text-brand-gold uppercase tracking-wider">
              {user?.role}
            </p>
          </div>
        </div>

        {/* Links list */}
        <div className="flex flex-col gap-1.5">
          <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 pb-1">
            Navigation
          </h4>

          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-btn text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-brand-primary text-white dark:bg-white dark:text-brand-primary'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5'
              }`
            }
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>{t('admin.dashboardTitle')}</span>
          </NavLink>

          <NavLink
            to="/admin/products"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-btn text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-brand-primary text-white dark:bg-white dark:text-brand-primary'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5'
              }`
            }
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{t('nav.products')}</span>
          </NavLink>

          <NavLink
            to="/admin/orders"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-btn text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-brand-primary text-white dark:bg-white dark:text-brand-primary'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5'
              }`
            }
          >
            <ClipboardList className="w-4 h-4" />
            <span>{t('nav.orders')}</span>
          </NavLink>
        </div>
      </div>

      {/* Logout button */}
      <button
        onClick={logout}
        className="flex items-center gap-3 px-3 py-2.5 rounded-btn text-xs font-semibold text-rose-500 hover:bg-rose-500/10 transition-colors w-full cursor-pointer mt-4"
      >
        <LogOut className="w-4 h-4" />
        <span>Logout</span>
      </button>
    </aside>
  );
};
