import React, { useState, useEffect } from 'react';
import { convertDriveUrlToDirectImage, convertDriveUrlToFallbackImage } from '../utils/driveUtils';

export const DEFAULT_NAV_LOGO = 'https://drive.google.com/file/d/1PQ7WHhYRNPuuXiJvRLrc4QQ0qxR9cTX7/view?usp=sharing';
export const DEFAULT_FOOTER_LOGO = 'https://drive.google.com/file/d/1Q3ggmCHN2c6pQCnLLkBXfh66isSaU4YH/view?usp=sharing';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
  showSubtitle?: boolean;
  customLogoUrl?: string;
}

export const Logo: React.FC<LogoProps> = ({ 
  variant = 'light', 
  className = '', 
  showSubtitle = true,
  customLogoUrl 
}) => {
  const isDarkBg = variant === 'dark';
  const rawUrl = customLogoUrl || (isDarkBg ? DEFAULT_FOOTER_LOGO : DEFAULT_NAV_LOGO);

  const primaryDirectUrl = convertDriveUrlToDirectImage(rawUrl);
  const fallbackDirectUrl = convertDriveUrlToFallbackImage(rawUrl);

  const [imgSrc, setImgSrc] = useState<string>(primaryDirectUrl);
  const [hasError, setHasError] = useState<boolean>(false);

  useEffect(() => {
    const direct = convertDriveUrlToDirectImage(rawUrl);
    setImgSrc(direct);
    setHasError(false);
  }, [rawUrl]);

  const handleError = () => {
    if (imgSrc !== fallbackDirectUrl && fallbackDirectUrl) {
      setImgSrc(fallbackDirectUrl);
    } else {
      setHasError(true);
    }
  };

  return (
    <div className={`flex items-center gap-3.5 group cursor-pointer ${className}`}>
      {/* Raw image displayed directly without any surrounding background/bordered container */}
      {!hasError ? (
        <img 
          src={imgSrc} 
          alt="Zeke Realty & Construction Development Logo" 
          onError={handleError}
          className="h-10 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105 shrink-0"
          referrerPolicy="no-referrer"
        />
      ) : (
        <div className="text-[#C8102E] font-black text-2xl font-display shrink-0">Z</div>
      )}

      {/* Brand Text Titles */}
      <div className="flex flex-col leading-tight">
        <span className={`font-display text-lg sm:text-xl font-extrabold tracking-tight uppercase ${isDarkBg ? 'text-white' : 'text-zinc-900'}`}>
          ZEKE REALTY
        </span>
        {showSubtitle && (
          <span className={`text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase ${isDarkBg ? 'text-zinc-400' : 'text-zinc-500'}`}>
            Construction Dev
          </span>
        )}
      </div>
    </div>
  );
};

