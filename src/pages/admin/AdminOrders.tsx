import * as React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { Order, OrderStatus } from '../../types';
import { AdminSidebar } from '../../components/admin/AdminSidebar';
import { DataTable, Column } from '../../components/admin/DataTable';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { OrderDetail } from '../../components/admin/OrderDetail';
import { useAuthStore } from '../../store/authStore';
import { Navigate } from 'react-router-dom';
import { Eye, ClipboardList } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';

export const AdminOrders: React.FC = () => {
  const { t } = useTranslation();
  const { isAdmin } = useAuthStore();
  const [selectedOrder, setSelectedOrder] = React.useState<Order | null>(null);

  // Fetch orders from MSW API
  const { data: orders = [], isLoading, refetch } = useQuery<Order[]>({
    queryKey: ['adminOrdersList'],
    queryFn: async () => {
      const res = await fetch('/api/admin/orders');
      if (!res.ok) throw new Error('Failed to load orders');
      return res.json();
    }
  });

  const statusVariants: Record<OrderStatus, 'primary' | 'secondary' | 'warning' | 'success' | 'danger'> = {
    pending: 'warning',
    processing: 'primary',
    shipped: 'info' as any, // fallback to standard styled classes
    delivered: 'success',
    cancelled: 'danger'
  };

  // Guard: if not authenticated as admin, redirect to login page
  if (!isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  // Define columns specs for DataTable
  const columns: Column<Order>[] = [
    {
      header: 'Order Reference',
      accessor: (o) => (
        <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
          {o.id}
        </span>
      ),
      className: 'w-[120px]'
    },
    {
      header: 'Date Placed',
      accessor: (o) => (
        <span className="text-[10px] text-slate-400">
          {new Date(o.createdAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </span>
      ),
      className: 'w-[150px]'
    },
    {
      header: 'Customer Details',
      accessor: (o) => (
        <div className="flex flex-col min-w-0">
          <span className="font-bold text-brand-primary dark:text-white truncate max-w-[180px]">
            {o.shipping.fullName}
          </span>
          <span className="text-[9px] text-slate-400 truncate max-w-[180px]">
            {o.shipping.email}
          </span>
        </div>
      )
    },
    {
      header: 'Purchased Items',
      accessor: (o) => (
        <span className="text-[10px]">
          {o.items.reduce((sum, item) => sum + item.quantity, 0)} items
        </span>
      ),
      className: 'w-[110px]'
    },
    {
      header: 'Grand Total',
      accessor: (o) => (
        <span className="font-extrabold text-brand-accent dark:text-white">
          {o.total.toFixed(2)} {t('common.currency')}
        </span>
      ),
      className: 'w-[110px]'
    },
    {
      header: 'Status',
      accessor: (o) => (
        <Badge variant={statusVariants[o.status] || 'secondary'}>
          {o.status.toUpperCase()}
        </Badge>
      ),
      className: 'w-[110px]'
    },
    {
      header: 'Actions',
      accessor: (o) => (
        <button
          onClick={() => setSelectedOrder(o)}
          className="p-1.5 rounded hover:bg-brand-accent/10 hover:text-brand-accent text-slate-400 transition-colors cursor-pointer flex items-center gap-1 mx-auto"
          title="Inspect Details"
        >
          <Eye className="w-4 h-4" />
        </button>
      ),
      className: 'w-[80px] text-center'
    }
  ];

  return (
    <div className="pb-16 pt-24 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-8 items-start">
      <AdminSidebar />

      <main className="flex-1 w-full flex flex-col gap-6">
        {/* Header Title */}
        <div className="flex flex-col gap-1 border-b border-slate-100 dark:border-white/5 pb-4">
          <h1 className="text-xl sm:text-2xl font-extrabold text-brand-primary dark:text-white uppercase tracking-wider flex items-center gap-2">
            <ClipboardList className="w-6 h-6 text-brand-accent" />
            <span>{t('nav.orders')}</span>
          </h1>
          <p className="text-xs text-slate-400">
            View transaction details, shipping addresses and update order delivery statuses.
          </p>
        </div>

        {/* Data list table */}
        <DataTable
          columns={columns}
          data={orders}
          keyExtractor={(o) => o.id}
          isLoading={isLoading}
          emptyMessage="No customer transactions logged"
        />

        {/* Modal: View Details and update order status */}
        <Modal
          isOpen={selectedOrder !== null}
          onClose={() => setSelectedOrder(null)}
          title="Inspect Customer Order"
          size="lg"
        >
          {selectedOrder !== null && (
            <OrderDetail
              order={selectedOrder}
              onSuccess={() => {
                setSelectedOrder(null);
                refetch();
              }}
              onCancel={() => setSelectedOrder(null)}
            />
          )}
        </Modal>
      </main>
    </div>
  );
};
