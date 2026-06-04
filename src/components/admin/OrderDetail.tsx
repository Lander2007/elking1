import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { Order, OrderStatus } from '../../types';
import { Button } from '../ui/Button';
import { useUIStore } from '../../store/uiStore';
import { Mail, Phone, MapPin, CreditCard, Box, Calendar } from 'lucide-react';
import { Badge } from '../ui/Badge';

interface OrderDetailProps {
  order: Order;
  onSuccess: () => void;
  onCancel: () => void;
}

export const OrderDetail: React.FC<OrderDetailProps> = ({ order, onSuccess, onCancel }) => {
  const { t } = useTranslation();
  const { showToast } = useUIStore();
  const [status, setStatus] = React.useState<OrderStatus>(order.status);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const statusVariants: Record<OrderStatus, 'primary' | 'secondary' | 'warning' | 'success' | 'danger'> = {
    pending: 'warning',
    processing: 'primary',
    shipped: 'info' as any, // fallback to standard styled classes
    delivered: 'success',
    cancelled: 'danger'
  };

  const handleStatusChange = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch(`/api/admin/orders/${order.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status })
      });

      if (!response.ok) {
        throw new Error('Failed to update order status');
      }

      showToast('Order status updated successfully', 'success');
      onSuccess();
    } catch (err: any) {
      showToast(err.message || 'Operation failed', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 text-left">
      {/* Top Summary Banner */}
      <div className="grid grid-cols-2 gap-4 bg-slate-50 dark:bg-white/[0.01] p-4 border border-slate-100 dark:border-white/5 rounded-card text-xs">
        <div className="flex flex-col gap-1">
          <span className="text-slate-400 font-semibold uppercase">Order ID</span>
          <span className="font-bold text-brand-primary dark:text-white text-sm">{order.id}</span>
        </div>
        <div className="flex flex-col gap-1 items-end">
          <span className="text-slate-400 font-semibold uppercase">Status</span>
          <Badge variant={statusVariants[order.status] || 'secondary'}>
            {order.status.toUpperCase()}
          </Badge>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-slate-400 font-semibold uppercase flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" /> Date Placed
          </span>
          <span className="font-bold text-brand-primary dark:text-white">
            {new Date(order.createdAt).toLocaleString()}
          </span>
        </div>
        <div className="flex flex-col gap-1 items-end">
          <span className="text-slate-400 font-semibold uppercase">Total Amount</span>
          <span className="font-extrabold text-brand-accent dark:text-white text-sm">
            {order.total.toFixed(2)} {t('common.currency')}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Customer Shipping Column */}
        <div className="flex flex-col gap-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-brand-primary dark:text-white pb-1.5 border-b border-slate-100 dark:border-white/5 flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-brand-accent" />
            Customer & Delivery Info
          </h4>
          
          <div className="flex flex-col gap-2.5 text-xs text-slate-600 dark:text-slate-300">
            <div className="font-bold text-brand-primary dark:text-white text-sm">
              {order.shipping.fullName}
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              <span>{order.shipping.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              <span>{order.shipping.phone}</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
              <div>
                <p>{order.shipping.address}</p>
                <p>{order.shipping.city}, {order.shipping.zipCode}</p>
                <p className="font-semibold text-brand-primary dark:text-white mt-0.5">{order.shipping.country}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-white/5">
              <CreditCard className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-semibold uppercase">
                Payment: {order.payment.method === 'credit_card' ? `Credit Card (Ending in ${order.payment.cardLastFour})` : order.payment.method === 'cod' ? 'Cash on Delivery' : 'PayPal'}
              </span>
            </div>
          </div>
        </div>

        {/* Ordered items column */}
        <div className="flex flex-col gap-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-brand-primary dark:text-white pb-1.5 border-b border-slate-100 dark:border-white/5 flex items-center gap-1.5">
            <Box className="w-4 h-4 text-brand-gold" />
            Products Ordered
          </h4>

          <div className="flex flex-col gap-3 max-h-[220px] overflow-y-auto pr-1">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between gap-3 text-xs py-1 border-b last:border-b-0 border-slate-50 dark:border-white/[0.02]">
                <div className="min-w-0">
                  <p className="font-bold text-brand-primary dark:text-white truncate">
                    {item.product.name}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    Color: {item.selectedColor} &bull; Qty: {item.quantity}
                  </p>
                </div>
                <div className="font-semibold text-brand-primary dark:text-white flex-shrink-0">
                  {(item.product.price * item.quantity).toFixed(2)} {t('common.currency')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modify Status Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-white/5 mt-2">
        <div className="flex items-center gap-3">
          <label className="text-xs font-bold text-brand-primary dark:text-white uppercase">
            Change Order Status:
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as OrderStatus)}
            className="px-3 py-1.5 text-xs bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-btn text-brand-primary dark:text-white outline-none focus:border-brand-accent cursor-pointer"
          >
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onCancel}
          >
            Close
          </Button>
          <Button
            type="button"
            variant="accent"
            size="sm"
            onClick={handleStatusChange}
            isLoading={isSubmitting}
          >
            Save Status
          </Button>
        </div>
      </div>
    </div>
  );
};
