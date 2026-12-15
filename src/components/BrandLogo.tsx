import { BRAND_INFO } from '../data/lasConcept';

interface BrandLogoProps {
  variant?: 'horizontal' | 'vertical';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Renders the official LAS Concept PNG logos while optically cropping
 * the generous outer padding in the 4096x4096 watermark source files.
 */
export function BrandLogo({
  variant = 'horizontal',
  size = 'md',
  className = '',
}: BrandLogoProps) {
  if (variant === 'vertical') {
    const dims =
      size === 'sm'
        ? { box: 'w-[104px] h-[80px]', img: 'w-[180px] h-[180px]' }
        : size === 'lg'
          ? { box: 'w-[164px] h-[126px]', img: 'w-[284px] h-[284px]' }
          : { box: 'w-[136px] h-[104px]', img: 'w-[236px] h-[236px]' };

    return (
      <span
        className={`relative inline-block overflow-hidden shrink-0 select-none ${dims.box} ${className}`}
      >
        <img
          src={BRAND_INFO.logoVertical}
          alt={`${BRAND_INFO.name} — ${BRAND_INFO.slogan}`}
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 max-w-none object-contain ${dims.img}`}
          decoding="async"
        />
      </span>
    );
  }

  const dims =
    size === 'sm'
      ? { box: 'w-[118px] h-[44px]', img: 'w-[192px] h-[192px]' }
      : size === 'lg'
        ? { box: 'w-[156px] h-[58px]', img: 'w-[252px] h-[252px]' }
        : { box: 'w-[134px] h-[50px]', img: 'w-[216px] h-[216px]' };

  return (
    <span
      className={`relative inline-block overflow-hidden shrink-0 select-none ${dims.box} ${className}`}
    >
      <img
        src={BRAND_INFO.logoHorizontal}
        alt={`${BRAND_INFO.name} — ${BRAND_INFO.slogan}`}
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 max-w-none object-contain ${dims.img}`}
        decoding="async"
      />
    </span>
  );
}
