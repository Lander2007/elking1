import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';
import { ShippingInfo } from '../../types';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { MapPin, ArrowRight } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';

const shippingSchema = z.object({
  fullName: z.string().min(3, 'Full name must be at least 3 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(8, 'Phone number must be at least 8 digits'),
  address: z.string().min(6, 'Please enter a valid street address'),
  city: z.string().min(2, 'City is required'),
  zipCode: z.string().min(4, 'ZIP/Postal code must be at least 4 characters'),
  country: z.string().min(2, 'Country is required')
});

type ShippingFormData = z.infer<typeof shippingSchema>;

interface CheckoutFormProps {
  onSubmit: (data: ShippingInfo) => void;
  defaultValues?: Partial<ShippingInfo>;
}

export const CheckoutForm: React.FC<CheckoutFormProps> = ({ onSubmit, defaultValues }) => {
  const { t } = useTranslation();
  const language = useUIStore((state) => state.language);
  const isRTL = language === 'ar';

  const {
    register,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm<ShippingFormData>({
    resolver: zodResolver(shippingSchema),
    defaultValues: {
      fullName: defaultValues?.fullName || '',
      email: defaultValues?.email || '',
      phone: defaultValues?.phone || '',
      address: defaultValues?.address || '',
      city: defaultValues?.city || '',
      zipCode: defaultValues?.zipCode || '',
      country: defaultValues?.country || 'Saudi Arabia'
    },
    mode: 'onChange'
  });

  return (
    <form 
      onSubmit={handleSubmit(onSubmit)} 
      className="flex flex-col gap-6 bg-white dark:bg-brand-surface-dark p-6 rounded-card border border-slate-100 dark:border-white/5"
    >
      <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-white/5">
        <MapPin className="w-5 h-5 text-brand-accent" />
        <h3 className="text-md font-bold text-brand-primary dark:text-white">
          {t('checkout.shippingTitle')}
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Full Name */}
        <div className="md:col-span-2">
          <Input
            label={t('checkout.fullName')}
            placeholder="John Doe"
            error={errors.fullName?.message}
            {...register('fullName')}
          />
        </div>

        {/* Email */}
        <div>
          <Input
            label={t('checkout.email')}
            type="email"
            placeholder="john@example.com"
            error={errors.email?.message}
            {...register('email')}
          />
        </div>

        {/* Phone */}
        <div>
          <Input
            label={t('checkout.phone')}
            type="tel"
            placeholder="+966 50 123 4567"
            error={errors.phone?.message}
            {...register('phone')}
          />
        </div>

        {/* Street Address */}
        <div className="md:col-span-2">
          <Input
            label={t('checkout.address')}
            placeholder="7482 King Fahd Rd, Olaya"
            error={errors.address?.message}
            {...register('address')}
          />
        </div>

        {/* City */}
        <div>
          <Input
            label={t('checkout.city')}
            placeholder="Riyadh"
            error={errors.city?.message}
            {...register('city')}
          />
        </div>

        {/* ZIP Code */}
        <div>
          <Input
            label={t('checkout.zipCode')}
            placeholder="11564"
            error={errors.zipCode?.message}
            {...register('zipCode')}
          />
        </div>

        {/* Country */}
        <div className="md:col-span-2">
          <Input
            label={t('checkout.country')}
            placeholder="Saudi Arabia"
            error={errors.country?.message}
            {...register('country')}
          />
        </div>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        variant="accent"
        className="w-full font-bold uppercase py-3.5 mt-2"
        rightIcon={<ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />}
      >
        Continue to Payment
      </Button>
    </form>
  );
};
