import * as React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../../store/authStore';
import { useUIStore } from '../../store/uiStore';
import { DashboardStats } from '../../types';
import { AdminSidebar } from '../../components/admin/AdminSidebar';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar 
} from 'recharts';
import { 
  ShieldAlert, 
  DollarSign, 
  ShoppingBag, 
  AlertTriangle, 
  ClipboardList 
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { t } = useTranslation();
  const { user, isAdmin, login } = useAuthStore();
  const { showToast } = useUIStore();

  const [email, setEmail] = React.useState('admin@kingstore.com');
  const [password, setPassword] = React.useState('admin123');
  const [isLoggingIn, setIsLoggingIn] = React.useState(false);

  // Fetch admin stats
  const { data: stats, isLoading, refetch } = useQuery<DashboardStats>({
    queryKey: ['adminStats'],
    queryFn: async () => {
      const res = await fetch('/api/admin/stats');
      if (!res.ok) throw new Error('Failed to load stats');
      return res.json();
    },
    enabled: isAdmin
  });

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsLoggingIn(true);
    try {
      const success = await login(email);
      if (success) {
        showToast('Successfully authenticated as Admin', 'success');
        refetch();
      }
    } catch (err: any) {
      showToast('Authentication failed', 'error');
    } finally {
      setIsLoggingIn(false);
    }
  };

  // If not logged in as Admin, show login form
  if (!isAdmin) {
    return (
      <div className="pb-16 pt-28 max-w-md mx-auto w-full px-4 flex flex-col gap-6">
        <div className="flex flex-col items-center gap-2.5 text-center">
          <div className="w-12 h-12 rounded-full bg-brand-gold/10 text-brand-gold flex items-center justify-center">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-brand-primary dark:text-white uppercase tracking-wider">
            Admin Access Portal
          </h1>
          <p className="text-xs text-slate-400">
            Log in as administrator to manage inventory, see charts and coordinate orders.
          </p>
        </div>

        <form onSubmit={handleLoginSubmit} className="bg-white dark:bg-brand-surface-dark border border-slate-100 dark:border-white/5 p-6 rounded-card shadow-card flex flex-col gap-4">
          <Input
            label="Admin Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@kingstore.com"
            required
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
          <div className="text-[10px] text-slate-400 font-semibold bg-slate-50 dark:bg-white/5 p-2 rounded">
            💡 Quick Test Tip: Leave default inputs and click sign-in.
          </div>
          <Button
            type="submit"
            variant="accent"
            className="w-full font-bold uppercase py-3 mt-2"
            isLoading={isLoggingIn}
          >
            Authenticate Admin
          </Button>
        </form>
      </div>
    );
  }

  return (
    <div className="pb-16 pt-24 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-8 items-start">
      {/* Sidebar (64 cols width on lg) */}
      <AdminSidebar />

      {/* Main Stats body */}
      <main className="flex-1 w-full flex flex-col gap-8">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl sm:text-2xl font-extrabold text-brand-primary dark:text-white uppercase tracking-wider">
            {t('admin.dashboardTitle')}
          </h1>
          <p className="text-xs text-slate-400">
            Welcome back, admin. Real-time accessory metrics and transaction sales.
          </p>
        </div>

        {isLoading || !stats ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="h-28 rounded-card bg-slate-200 dark:bg-white/5 border border-slate-100 dark:border-white/5" />
            ))}
          </div>
        ) : (
          /* Stats cards row */
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Revenue */}
            <div className="p-4 bg-white dark:bg-brand-surface-dark border border-slate-100 dark:border-white/5 rounded-card shadow-sm flex items-center gap-4">
              <div className="p-3 rounded-btn bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <DollarSign className="w-5 h-5" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider truncate">
                  {t('admin.revenue')}
                </span>
                <span className="text-md sm:text-lg font-extrabold text-brand-primary dark:text-white mt-0.5 truncate">
                  {stats.totalRevenue.toFixed(2)} {t('common.currency')}
                </span>
              </div>
            </div>

            {/* Orders */}
            <div className="p-4 bg-white dark:bg-brand-surface-dark border border-slate-100 dark:border-white/5 rounded-card shadow-sm flex items-center gap-4">
              <div className="p-3 rounded-btn bg-brand-accent/10 text-brand-accent">
                <ClipboardList className="w-5 h-5" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider truncate">
                  {t('admin.ordersCount')}
                </span>
                <span className="text-md sm:text-lg font-extrabold text-brand-primary dark:text-white mt-0.5 truncate">
                  {stats.totalOrders}
                </span>
              </div>
            </div>

            {/* Products */}
            <div className="p-4 bg-white dark:bg-brand-surface-dark border border-slate-100 dark:border-white/5 rounded-card shadow-sm flex items-center gap-4">
              <div className="p-3 rounded-btn bg-brand-gold/10 text-brand-gold">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider truncate">
                  {t('admin.productsCount')}
                </span>
                <span className="text-md sm:text-lg font-extrabold text-brand-primary dark:text-white mt-0.5 truncate">
                  {stats.totalProducts}
                </span>
              </div>
            </div>

            {/* Low stock */}
            <div className="p-4 bg-white dark:bg-brand-surface-dark border border-slate-100 dark:border-white/5 rounded-card shadow-sm flex items-center gap-4">
              <div className={`p-3 rounded-btn ${stats.lowStockCount > 0 ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400' : 'bg-slate-100 text-slate-400'}`}>
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider truncate">
                  {t('admin.lowStock')}
                </span>
                <span className={`text-md sm:text-lg font-extrabold mt-0.5 truncate ${stats.lowStockCount > 0 ? 'text-rose-500' : 'text-brand-primary dark:text-white'}`}>
                  {stats.lowStockCount}
                </span>
              </div>
            </div>

          </div>
        )}

        {/* Charts block */}
        {!isLoading && stats && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Chart 1: Revenue Area */}
            <div className="bg-white dark:bg-brand-surface-dark border border-slate-100 dark:border-white/5 rounded-card p-5 shadow-sm flex flex-col gap-4">
              <h3 className="text-xs font-bold text-brand-primary dark:text-white uppercase tracking-wider border-b border-slate-100 dark:border-white/5 pb-2">
                {t('admin.revenueChart')}
              </h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={stats.revenueByDate}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B6FE8" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#3B6FE8" stopOpacity={0.01}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                    <XAxis dataKey="date" stroke="#94a3b8" fontSize={10} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />
                    <Tooltip contentStyle={{ background: '#0a0f2c', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
                    <Area type="monotone" dataKey="amount" stroke="#3B6FE8" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Top Products Bar */}
            <div className="bg-white dark:bg-brand-surface-dark border border-slate-100 dark:border-white/5 rounded-card p-5 shadow-sm flex flex-col gap-4">
              <h3 className="text-xs font-bold text-brand-primary dark:text-white uppercase tracking-wider border-b border-slate-100 dark:border-white/5 pb-2">
                {t('admin.topProductsChart')}
              </h3>
              <div className="h-64 w-full text-xs">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.topProducts}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={8} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />
                    <Tooltip contentStyle={{ background: '#0a0f2c', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
                    <Bar dataKey="sales" fill="#C9A84C" radius={[4, 4, 0, 0]} maxBarSize={45} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>
        )}
      </main>
    </div>
  );
};
