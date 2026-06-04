import * as React from 'react';
import { CreditCard, Sparkles } from 'lucide-react';

interface CreditCardPreviewProps {
  number: string;
  name: string;
  expiry: string;
  cvv: string;
  focused: 'number' | 'name' | 'expiry' | 'cvv' | '';
}

export const CreditCardPreview: React.FC<CreditCardPreviewProps> = ({
  number,
  name,
  expiry,
  cvv,
  focused
}) => {
  const isFlipped = focused === 'cvv';

  const formatCardNumber = (num: string) => {
    // Fill up empty digits with dots or blocks
    const cleanNum = num.replace(/\s?/g, '').slice(0, 16);
    const pad = '••••••••••••••••';
    const final = cleanNum + pad.slice(cleanNum.length);
    
    // Group in fours
    return (
      final.slice(0, 4) + ' ' + 
      final.slice(4, 8) + ' ' + 
      final.slice(8, 12) + ' ' + 
      final.slice(12, 16)
    );
  };

  return (
    <div className="w-full max-w-[360px] h-[210px] perspective-1000 mx-auto select-none">
      <div 
        className={`w-full h-full relative transition-transform duration-700 transform-style-3d ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* CARD FRONT PANEL */}
        <div className="w-full h-full absolute inset-0 rounded-card bg-gradient-to-tr from-brand-primary to-brand-accent p-6 flex flex-col justify-between text-white backface-hidden shadow-card border border-white/10 overflow-hidden">
          {/* Holographic glowing orb background */}
          <div className="absolute -top-12 -left-12 w-32 h-32 rounded-full bg-brand-gold/20 blur-2xl" />
          <div className="absolute -bottom-16 -right-16 w-40 h-40 rounded-full bg-brand-accent/30 blur-2xl" />

          {/* Card Brand Header */}
          <div className="flex items-center justify-between z-10">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-5 h-5 text-brand-gold animate-pulse" />
              <span className="text-[10px] font-extrabold tracking-widest uppercase text-slate-200">
                King-Store Black
              </span>
            </div>
            <CreditCard className="w-6 h-6 text-brand-gold" />
          </div>

          {/* Chip */}
          <div className="w-10 h-7 rounded bg-gradient-to-r from-amber-200 to-yellow-500/80 border border-amber-300 relative z-10 flex items-center justify-center">
            <div className="grid grid-cols-3 gap-0.5 w-6 h-5 opacity-40">
              {Array.from({ length: 9 }).map((_, idx) => (
                <div key={idx} className="bg-brand-primary rounded-[1px]" />
              ))}
            </div>
          </div>

          {/* Card Number */}
          <div className="text-[17px] font-mono tracking-widest text-center py-1 z-10">
            {formatCardNumber(number)}
          </div>

          {/* Footer details */}
          <div className="flex items-center justify-between text-[9px] uppercase tracking-wider font-semibold z-10">
            <div className="flex flex-col">
              <span className="text-slate-300 text-[8px] lowercase">card holder</span>
              <span className="text-white truncate max-w-[170px]">
                {name.trim() || 'Your Name'}
              </span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-slate-300 text-[8px] lowercase">expires</span>
              <span className="text-white">{expiry || 'MM/YY'}</span>
            </div>
          </div>
        </div>

        {/* CARD BACK PANEL */}
        <div className="w-full h-full absolute inset-0 rounded-card bg-gradient-to-br from-brand-primary via-slate-900 to-brand-primary p-6 flex flex-col justify-between text-white backface-hidden rotate-y-180 shadow-card border border-white/5">
          {/* Black Magnetic Strip */}
          <div className="w-full h-10 bg-slate-950 absolute left-0 top-6" />

          {/* Signature Strip */}
          <div className="mt-12 flex items-center justify-between gap-3 z-10">
            <div className="flex-1 h-9 bg-slate-100 rounded-btn flex items-center justify-end px-3">
              {/* CVV text */}
              <span className="text-brand-primary font-mono font-bold tracking-widest text-sm">
                {cvv || '•••'}
              </span>
            </div>
            <div className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">
              AUTHORIZED SIGNATURE
            </div>
          </div>

          {/* Disclaimer Text */}
          <div className="text-[7px] text-slate-500 leading-tight text-center mt-4">
            This card is issued by King-Store for VIP access to Samsung & iPhone accessories. Use is subject to customer terms.
          </div>
        </div>
      </div>
    </div>
  );
};
