import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCartStore } from '../../store/cartStore';
import { useUIStore } from '../../store/uiStore';
import { ShippingInfo, PaymentInfo, Order } from '../../types';
import { CreditCardPreview } from './CreditCardPreview';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { CreditCard, DollarSign, Wallet, Check } from 'lucide-react';

const cardPaymentSchema = z.object({
  cardNumber: z.string().regex(/^\d{16}$/, 'Card number must be exactly 16 digits'),
  cardHolder: z.string().min(3, 'Cardholder name is required'),
  cardExpiry: z.string().regex(/^(0[1-9]|1[0-2])\/?([2-9][0-9])$/, 'Expiry date must be in MM/YY format'),
  cardCvv: z.string().regex(/^\d{3}$/, 'CVV must be exactly 3 digits')
});

type CardPaymentData = z.infer<typeof cardPaymentSchema>;

interface PaymentFormProps {
  shippingInfo: ShippingInfo;
}

export const PaymentForm: React.FC<PaymentFormProps> = ({ shippingInfo }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const language = useUIStore((state) => state.language);
  const { items, getTotal, clearCart } = useCartStore();
  const { showToast } = useUIStore();

  const [paymentMethod, setPaymentMethod] = React.useState<'credit_card' | 'paypal' | 'cod'>('credit_card');
  const [cardFocused, setCardFocused] = React.useState<'number' | 'name' | 'expiry' | 'cvv' | ''>('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm<CardPaymentData>({
    resolver: zodResolver(cardPaymentSchema),
    defaultValues: {
      cardNumber: '',
      cardHolder: '',
      cardExpiry: '',
      cardCvv: ''
    }
  });

  // Watch card inputs to update credit card preview in real-time
  const cardNo = watch('cardNumber') || '';
  const cardName = watch('cardHolder') || '';
  const cardExpiry = watch('cardExpiry') || '';
  const cardCvv = watch('cardCvv') || '';

  const handleOrderSubmission = async (cardData?: CardPaymentData) => {
    setIsSubmitting(true);
    
    // Prepare payment details for API
    let paymentDetails: PaymentInfo = {
      method: paymentMethod
    };

    if (paymentMethod === 'credit_card' && cardData) {
      paymentDetails.cardLastFour = cardData.cardNumber.slice(-4);
      paymentDetails.transactionId = 'TXN-' + Math.floor(100000 + Math.random() * 900000);
    } else if (paymentMethod === 'paypal') {
      paymentDetails.transactionId = 'PAY-' + Math.floor(100000 + Math.random() * 900000);
    }

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          items,
          shipping: shippingInfo,
          payment: paymentDetails,
          total: getTotal()
        })
      });

      if (!response.ok) {
        throw new Error('Order checkout failed');
      }

      const orderData: Order = await response.json();
      
      // Clear shopping cart state
      clearCart();
      showToast(t('checkout.orderSuccess'), 'success');
      
      // Redirect to Order Confirm page
      navigate('/order-confirm', { state: { order: orderData } });
    } catch (err: any) {
      showToast(err.message || 'Payment processing failed', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFormSubmit = (data: CardPaymentData) => {
    handleOrderSubmission(data);
  };

  const handleCodOrPaypalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleOrderSubmission();
  };

  return (
    <div className="flex flex-col gap-8 bg-white dark:bg-brand-surface-dark p-6 rounded-card border border-slate-100 dark:border-white/5">
      {/* Payment methods selector tabs */}
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-bold text-brand-primary dark:text-white uppercase tracking-wider">
          {t('checkout.paymentTitle')}
        </h3>
        
        <div className="grid grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => setPaymentMethod('credit_card')}
            className={`flex flex-col items-center justify-center p-3 rounded-btn border text-center transition-all cursor-pointer gap-2 ${
              paymentMethod === 'credit_card'
                ? 'border-brand-accent bg-brand-accent/5 text-brand-accent'
                : 'border-slate-200 dark:border-white/10 text-slate-400 hover:border-slate-300 dark:hover:border-white/20'
            }`}
          >
            <CreditCard className="w-5 h-5" />
            <span className="text-[10px] font-bold uppercase">{t('checkout.creditCard')}</span>
          </button>

          <button
            type="button"
            onClick={() => setPaymentMethod('paypal')}
            className={`flex flex-col items-center justify-center p-3 rounded-btn border text-center transition-all cursor-pointer gap-2 ${
              paymentMethod === 'paypal'
                ? 'border-brand-accent bg-brand-accent/5 text-brand-accent'
                : 'border-slate-200 dark:border-white/10 text-slate-400 hover:border-slate-300 dark:hover:border-white/20'
            }`}
          >
            <DollarSign className="w-5 h-5" />
            <span className="text-[10px] font-bold uppercase">{t('checkout.paypal')}</span>
          </button>

          <button
            type="button"
            onClick={() => setPaymentMethod('cod')}
            className={`flex flex-col items-center justify-center p-3 rounded-btn border text-center transition-all cursor-pointer gap-2 ${
              paymentMethod === 'cod'
                ? 'border-brand-accent bg-brand-accent/5 text-brand-accent'
                : 'border-slate-200 dark:border-white/10 text-slate-400 hover:border-slate-300 dark:hover:border-white/20'
            }`}
          >
            <Wallet className="w-5 h-5" />
            <span className="text-[10px] font-bold uppercase">{t('checkout.cod')}</span>
          </button>
        </div>
      </div>

      {/* Credit Card inputs & preview */}
      {paymentMethod === 'credit_card' ? (
        <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-6">
          <CreditCardPreview
            number={cardNo}
            name={cardName}
            expiry={cardExpiry}
            cvv={cardCvv}
            focused={cardFocused}
          />

          <div className="flex flex-col gap-4 mt-2">
            {/* Card Number */}
            <Input
              label={t('checkout.cardNumber')}
              placeholder="1234567890123456"
              maxLength={16}
              error={errors.cardNumber?.message}
              {...register('cardNumber', {
                onBlur: () => setCardFocused('')
              })}
              onFocus={() => setCardFocused('number')}
            />

            {/* Cardholder Name */}
            <Input
              label={t('checkout.cardHolder')}
              placeholder="JOHN DOE"
              error={errors.cardHolder?.message}
              {...register('cardHolder', {
                onBlur: () => setCardFocused('')
              })}
              onFocus={() => setCardFocused('name')}
            />

            <div className="grid grid-cols-2 gap-4">
              {/* Expiry */}
              <Input
                label={t('checkout.expiryDate')}
                placeholder="MM/YY"
                maxLength={5}
                error={errors.cardExpiry?.message}
                {...register('cardExpiry', {
                  onBlur: () => setCardFocused('')
                })}
                onFocus={() => setCardFocused('expiry')}
              />

              {/* CVV */}
              <Input
                label={t('checkout.cvv')}
                placeholder="123"
                maxLength={3}
                error={errors.cardCvv?.message}
                {...register('cardCvv', {
                  onBlur: () => setCardFocused('')
                })}
                onFocus={() => setCardFocused('cvv')}
              />
            </div>
          </div>

          <Button
            type="submit"
            variant="accent"
            className="w-full font-bold uppercase py-3.5 mt-2"
            isLoading={isSubmitting}
          >
            {t('checkout.placeOrder')} ({getTotal().toFixed(2)} {t('common.currency')})
          </Button>
        </form>
      ) : (
        /* Alternative payment form (Paypal / COD) */
        <form onSubmit={handleCodOrPaypalSubmit} className="flex flex-col gap-6">
          {paymentMethod === 'paypal' ? (
            <div className="p-6 rounded-btn border border-yellow-500/20 bg-yellow-500/5 flex flex-col items-center justify-center gap-3 text-center">
              <span className="text-yellow-600 font-extrabold text-lg italic tracking-wider">PayPal</span>
              <p className="text-xs text-slate-500 max-w-[280px]">
                Upon clicking checkout, you will be redirected to PayPal sandbox to authenticate credentials safely.
              </p>
            </div>
          ) : (
            <div className="p-6 rounded-btn border border-brand-accent/20 bg-brand-accent/5 flex flex-col items-center justify-center gap-3 text-center">
              <Wallet className="w-8 h-8 text-brand-accent animate-pulse" />
              <p className="text-xs text-slate-500 max-w-[280px]">
                Cash on Delivery (COD) carries no processing fees. Please prepare exact money when courier agent contacts you.
              </p>
            </div>
          )}

          <Button
            type="submit"
            variant="accent"
            className="w-full font-bold uppercase py-3.5"
            isLoading={isSubmitting}
          >
            Confirm & Complete Order
          </Button>
        </form>
      )}
    </div>
  );
};
