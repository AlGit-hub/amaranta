import { useState } from 'react';
import { STORE_CONFIG } from '../data/products';

interface StoreLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES = {
  sm: 'h-10 w-10',
  md: 'h-11 w-11',
  lg: 'h-14 w-14',
} as const;

export function StoreLogo({ size = 'md' }: StoreLogoProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${SIZE_CLASSES[size]} shrink-0 rounded-full bg-[#1B2A4A] text-white flex items-center justify-center font-display font-bold text-base select-none`}
        aria-hidden="true"
      >
        A
      </div>
    );
  }

  return (
    <div
      className={`${SIZE_CLASSES[size]} shrink-0 rounded-full overflow-hidden bg-white border border-[#1B2A4A]/15 shadow-xs`}
    >
      <img
        src={STORE_CONFIG.logoPath}
        alt="Logo de Papelería Los Útiles de Amaranta"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover object-center scale-[1.04]"
      />
    </div>
  );
}
