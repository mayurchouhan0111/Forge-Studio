import React from 'react';

interface VBuildLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const VBuildLogoIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <path d="M16 16L48 84L61 54L38 16H16Z" fill="#FF4D19" />
    <path d="M52 52L72 16H88L63 66L52 52Z" fill="#F5F2E8" />
  </svg>
);

const VBuildLogo: React.FC<VBuildLogoProps> = ({ size = 'md', className = '' }) => {
  const iconSizes = { sm: 'w-6 h-6', md: 'w-7 h-7', lg: 'w-10 h-10' };
  const textSizes = { sm: 'text-base', md: 'text-xl', lg: 'text-3xl' };

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <VBuildLogoIcon className={iconSizes[size]} />
      <span className={`font-display font-bold uppercase tracking-[0.06em] text-[#F5F2E8] leading-none ${textSizes[size]}`}>
        V <span className="text-[#FF4D19]">BUILD</span>
      </span>
    </span>
  );
};

export default VBuildLogo;
