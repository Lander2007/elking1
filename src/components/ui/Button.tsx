import * as React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'accent' | 'gold' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading = false, children, leftIcon, rightIcon, disabled, ...props }, ref) => {
    
    const baseStyles = 'inline-flex items-center justify-center font-medium rounded-btn transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent active:scale-98 disabled:opacity-50 disabled:pointer-events-none cursor-pointer';
    
    const variants = {
      primary: 'bg-brand-primary text-white hover:bg-brand-primary/90 focus:ring-brand-primary dark:bg-white dark:text-brand-primary dark:hover:bg-white/90',
      accent: 'bg-brand-accent text-white hover:bg-brand-accent/90 focus:ring-brand-accent',
      gold: 'bg-brand-gold text-brand-primary hover:bg-brand-gold/90 focus:ring-brand-gold font-bold',
      outline: 'border-2 border-brand-primary text-brand-primary hover:bg-brand-primary/5 focus:ring-brand-primary dark:border-white/20 dark:text-white dark:hover:bg-white/5',
      ghost: 'text-brand-primary hover:bg-brand-primary/5 focus:ring-brand-primary dark:text-white dark:hover:bg-white/5'
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-xs',
      md: 'px-4 py-2.5 text-sm',
      lg: 'px-6 py-3.5 text-base'
    };

    return (
      <motion.button
        ref={ref}
        disabled={disabled || isLoading}
        whileTap={{ scale: 0.98 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...(props as any)}
      >
        {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin rtl:ml-2 rtl:mr-0" />}
        {!isLoading && leftIcon && <span className="mr-2 rtl:ml-2 rtl:mr-0">{leftIcon}</span>}
        {children}
        {!isLoading && rightIcon && <span className="ml-2 rtl:mr-2 rtl:ml-0">{rightIcon}</span>}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
