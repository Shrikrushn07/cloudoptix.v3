import React from 'react';
import { CloudProviderId } from '../../types';

interface CloudProviderLogoProps {
  provider: CloudProviderId | 'kubernetes' | 'terraform' | string;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const CloudProviderLogo: React.FC<CloudProviderLogoProps> = ({
  provider,
  className = '',
  size = 'md',
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-10 h-10',
  };

  const currentSizeClass = sizeClasses[size] || 'w-6 h-6';

  switch (provider.toLowerCase()) {
    case 'provider_a':
    case 'provider a':
    case 'cloud provider a':
      return (
        <svg
          viewBox="0 0 48 48"
          className={`${currentSizeClass} ${className} shrink-0`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Cloud Provider A"
        >
          {/* Neutral Geometric Server-Stack Icon */}
          <rect width="48" height="48" rx="10" fill="#181F2E" />
          <rect x="10" y="10" width="28" height="8" rx="2" stroke="#F59E0B" strokeWidth="2.2" fill="#F59E0B" fillOpacity="0.14" />
          <circle cx="15" cy="14" r="1.5" fill="#F59E0B" />
          <line x1="20" y1="14" x2="33" y2="14" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />

          <rect x="10" y="20" width="28" height="8" rx="2" stroke="#F59E0B" strokeWidth="2.2" fill="#F59E0B" fillOpacity="0.14" />
          <circle cx="15" cy="24" r="1.5" fill="#F59E0B" />
          <line x1="20" y1="24" x2="33" y2="24" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />

          <rect x="10" y="30" width="28" height="8" rx="2" stroke="#F59E0B" strokeWidth="2.2" fill="#F59E0B" fillOpacity="0.14" />
          <circle cx="15" cy="34" r="1.5" fill="#F59E0B" />
          <line x1="20" y1="34" x2="33" y2="34" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'provider_b':
    case 'provider b':
    case 'cloud provider b':
      return (
        <svg
          viewBox="0 0 48 48"
          className={`${currentSizeClass} ${className} shrink-0`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Cloud Provider B"
        >
          {/* Neutral Geometric Network-Grid Icon */}
          <rect width="48" height="48" rx="10" fill="#0B1528" />
          <path
            d="M14 14H34M14 24H34M14 34H34M14 14V34M24 14V34M34 14V34"
            stroke="#0EA5E9"
            strokeWidth="1.8"
            strokeOpacity="0.65"
          />
          <rect x="11.5" y="11.5" width="5" height="5" rx="1.2" fill="#38BDF8" />
          <rect x="21.5" y="11.5" width="5" height="5" rx="1.2" fill="#0EA5E9" />
          <rect x="31.5" y="11.5" width="5" height="5" rx="1.2" fill="#38BDF8" />
          <rect x="11.5" y="21.5" width="5" height="5" rx="1.2" fill="#0EA5E9" />
          <rect x="21.5" y="21.5" width="5" height="5" rx="1.2" fill="#7DD3FC" />
          <rect x="31.5" y="21.5" width="5" height="5" rx="1.2" fill="#0EA5E9" />
          <rect x="11.5" y="31.5" width="5" height="5" rx="1.2" fill="#38BDF8" />
          <rect x="21.5" y="31.5" width="5" height="5" rx="1.2" fill="#0EA5E9" />
          <rect x="31.5" y="31.5" width="5" height="5" rx="1.2" fill="#38BDF8" />
        </svg>
      );

    case 'provider_c':
    case 'provider c':
    case 'cloud provider c':
      return (
        <svg
          viewBox="0 0 48 48"
          className={`${currentSizeClass} ${className} shrink-0`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Cloud Provider C"
        >
          {/* Neutral Geometric Node-Cluster Icon */}
          <rect width="48" height="48" rx="10" fill="#131B2E" />
          <path
            d="M24 12L35 19V29L24 36L13 29V19L24 12Z"
            stroke="#3B82F6"
            strokeWidth="1.8"
            strokeOpacity="0.6"
          />
          <path
            d="M24 24L24 12M24 24L35 19M24 24L35 29M24 24L24 36M24 24L13 29M24 24L13 19"
            stroke="#60A5FA"
            strokeWidth="1.8"
          />
          <circle cx="24" cy="24" r="4.2" fill="#3B82F6" stroke="#93C5FD" strokeWidth="1.5" />
          <circle cx="24" cy="12" r="2.6" fill="#60A5FA" />
          <circle cx="35" cy="19" r="2.6" fill="#38BDF8" />
          <circle cx="35" cy="29" r="2.6" fill="#34D399" />
          <circle cx="24" cy="36" r="2.6" fill="#60A5FA" />
          <circle cx="13" cy="29" r="2.6" fill="#34D399" />
          <circle cx="13" cy="19" r="2.6" fill="#38BDF8" />
        </svg>
      );

    case 'kubernetes':
    case 'k8s':
      return (
        <svg
          viewBox="0 0 48 48"
          className={`${currentSizeClass} ${className} shrink-0`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="48" height="48" rx="10" fill="#1A2744" />
          <path
            d="M24 11L35 17.5V30.5L24 37L13 30.5V17.5L24 11Z"
            stroke="#326CE5"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="24" r="4.5" fill="#326CE5" />
          <path d="M24 15V19.5M24 28.5V33M16 19.5L19.5 21.5M28.5 26.5L32 28.5M16 28.5L19.5 26.5M28.5 21.5L32 19.5" stroke="#326CE5" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'terraform':
      return (
        <svg
          viewBox="0 0 48 48"
          className={`${currentSizeClass} ${className} shrink-0`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="48" height="48" rx="10" fill="#1C182B" />
          <path d="M14 14L21.5 18.5V27.5L14 23V14Z" fill="#844FBA" />
          <path d="M23 19.5L30.5 15V24L23 28.5V19.5Z" fill="#5C4EE5" />
          <path d="M23 30.5L30.5 26V35L23 39.5V30.5Z" fill="#844FBA" />
          <path d="M32 14L39.5 18.5V27.5L32 23V14Z" fill="#00BC7F" />
        </svg>
      );

    default:
      return (
        <div
          className={`${currentSizeClass} ${className} rounded-lg bg-indigo-600/20 border border-indigo-500/40 text-indigo-400 flex items-center justify-center font-bold text-xs shrink-0`}
        >
          {provider.slice(0, 3).toUpperCase()}
        </div>
      );
  }
};
