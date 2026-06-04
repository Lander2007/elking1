import * as React from 'react';
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { CartDrawer } from '../components/cart/CartDrawer';
import { Sidebar } from '../components/layout/Sidebar';
import { Toast } from '../components/ui/Toast';
import { Skeleton } from '../components/ui/Skeleton';

// Lazy-loaded page chunks — each becomes a separate async bundle
const Home = React.lazy(() => import('../pages/Home').then(m => ({ default: m.Home })));
const BrandPage = React.lazy(() => import('../pages/BrandPage').then(m => ({ default: m.BrandPage })));
const ModelPage = React.lazy(() => import('../pages/ModelPage').then(m => ({ default: m.ModelPage })));
const ProductListing = React.lazy(() => import('../pages/ProductListing').then(m => ({ default: m.ProductListing })));
const ProductDetail = React.lazy(() => import('../pages/ProductDetail').then(m => ({ default: m.ProductDetail })));
const SearchPage = React.lazy(() => import('../pages/SearchPage').then(m => ({ default: m.SearchPage })));
const Checkout = React.lazy(() => import('../pages/Checkout').then(m => ({ default: m.Checkout })));
const Payment = React.lazy(() => import('../pages/Payment').then(m => ({ default: m.Payment })));
const OrderConfirm = React.lazy(() => import('../pages/OrderConfirm').then(m => ({ default: m.OrderConfirm })));

// Admin pages — separate lazy chunk
const AdminDashboard = React.lazy(() => import('../pages/admin/AdminDashboard').then(m => ({ default: m.AdminDashboard })));
const AdminProducts = React.lazy(() => import('../pages/admin/AdminProducts').then(m => ({ default: m.AdminProducts })));
const AdminOrders = React.lazy(() => import('../pages/admin/AdminOrders').then(m => ({ default: m.AdminOrders })));

// Page loading fallback
const PageLoader = () => (
  <div className="pt-28 pb-16 max-w-7xl mx-auto w-full px-4 flex flex-col gap-6">
    <Skeleton className="h-8 w-48 rounded" />
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <Skeleton key={i} className="h-72 rounded-card" />
      ))}
    </div>
  </div>
);

// Global layout wrapper
const GlobalLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <Sidebar />
      <CartDrawer />
      <main className="flex-grow w-full bg-brand-surface-light dark:bg-brand-surface-dark transition-colors duration-300">
        <React.Suspense fallback={<PageLoader />}>
          <Outlet />
        </React.Suspense>
      </main>
      <Footer />
      <Toast />
    </div>
  );
};

export const router = createBrowserRouter([
  {
    path: '/',
    element: <GlobalLayout />,
    children: [
      {
        path: '',
        element: <Home />
      },
      {
        path: 'brand/:brandId',
        element: <BrandPage />
      },
      {
        path: 'brand/:brandId/:modelId',
        element: <ModelPage />
      },
      {
        path: 'products',
        element: <ProductListing />
      },
      {
        path: 'product/:id',
        element: <ProductDetail />
      },
      {
        path: 'search',
        element: <SearchPage />
      },
      {
        path: 'checkout',
        element: <Checkout />
      },
      {
        path: 'payment',
        element: <Payment />
      },
      {
        path: 'order-confirm',
        element: <OrderConfirm />
      },
      {
        path: 'admin',
        element: <AdminDashboard />
      },
      {
        path: 'admin/products',
        element: <AdminProducts />
      },
      {
        path: 'admin/orders',
        element: <AdminOrders />
      }
    ]
  }
]);

export const AppRouter: React.FC = () => {
  return <RouterProvider router={router} />;
};
