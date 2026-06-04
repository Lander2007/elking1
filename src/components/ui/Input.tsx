import * as React from 'react';
import { cn } from '../../lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', label, error, helperText, id, ...props }, ref) => {
    const inputId = id || React.useId();
    
    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label 
            htmlFor={inputId} 
            className="text-xs font-semibold text-brand-primary/75 dark:text-white/75"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <input
            id={inputId}
            type={type}
            ref={ref}
            className={cn(
              "w-full px-3.5 py-2.5 text-sm bg-white dark:bg-brand-surface-dark border rounded-btn transition-all duration-200 outline-none",
              "border-slate-200 dark:border-white/10 text-brand-primary dark:text-white",
              "placeholder:text-slate-400 dark:placeholder:text-slate-500",
              "focus:border-brand-accent focus:ring-1 focus:ring-brand-accent/30",
              error && "border-red-500 dark:border-red-500/80 focus:border-red-500 focus:ring-red-500/20",
              className
            )}
            {...props}
          />
        </div>
        {error && (
          <span className="text-xs text-red-500 animate-fadeIn">{error}</span>
        )}
        {!error && helperText && (
          <span className="text-xs text-slate-400">{helperText}</span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
