import React from 'react';
import type { GlasswareType } from '../types/alcohol';

interface GlasswareIconProps {
  type: GlasswareType;
  className?: string;
}

export const GlasswareIcon: React.FC<GlasswareIconProps> = ({
  type,
  className = 'h-12 w-12',
}) => {
  const stroke = 'currentColor';

  const renderShape = () => {
    switch (type) {
      case 'glencairn':
        return (
          <>
            <path d="M20 10h24c0 9 5 15 5 22 0 7-6 12-17 12s-17-5-17-12c0-7 5-13 5-22z" />
            <path d="M23 44h18l2 9H21l2-9z" />
            <path d="M18 29c5 2 23 2 28 0" strokeDasharray="2 2" opacity="0.55" />
          </>
        );
      case 'tulip':
        return (
          <>
            <path d="M22 9h20c-1 8 5 13 5 20 0 6-6 11-15 11s-15-5-15-11c0-7 6-12 5-20z" />
            <line x1="32" y1="40" x2="32" y2="54" />
            <path d="M21 54h22" />
          </>
        );
      case 'bordeaux':
        return (
          <>
            <path d="M21 8h22l1 17c0 9-5 15-12 15s-12-6-12-15l1-17z" />
            <line x1="32" y1="40" x2="32" y2="55" />
            <path d="M21 55h22" />
            <path d="M21 25c6 1.5 16 1.5 22 0" strokeDasharray="2 2" opacity="0.5" />
          </>
        );
      case 'burgundy':
        return (
          <>
            <path d="M23 10h18c4 7 8 12 8 18 0 7-7 13-17 13s-17-6-17-13c0-6 4-11 8-18z" />
            <line x1="32" y1="41" x2="32" y2="55" />
            <path d="M21 55h22" />
          </>
        );
      case 'flute':
        return (
          <>
            <path d="M26 7h12l1 22c0 6-3 10-7 10s-7-4-7-10l1-22z" />
            <line x1="32" y1="39" x2="32" y2="55" />
            <path d="M22 55h20" />
            <circle cx="31" cy="28" r="1" fill={stroke} />
            <circle cx="34" cy="22" r="1" fill={stroke} />
            <circle cx="31" cy="16" r="1" fill={stroke} />
          </>
        );
      case 'white-wine':
        return (
          <>
            <path d="M22 10h20l1 15c0 8-5 14-11 14s-11-6-11-14l1-15z" />
            <line x1="32" y1="39" x2="32" y2="55" />
            <path d="M22 55h20" />
          </>
        );
      case 'coupe':
        return (
          <>
            <path d="M13 18h38c0 10-8 16-19 16s-19-6-19-16z" />
            <line x1="32" y1="34" x2="32" y2="54" />
            <path d="M20 54h24" />
          </>
        );
      case 'rocks':
        return (
          <>
            <path d="M16 15h32l-3 38H19l-3-38z" />
            <rect x="24" y="29" width="16" height="16" rx="2" opacity="0.55" />
            <line x1="18" y1="47" x2="46" y2="47" opacity="0.45" />
          </>
        );
      case 'chalice':
        return (
          <>
            <path d="M16 11h32c0 14-6 23-16 23S16 25 16 11z" />
            <path d="M29 34h6l1 18h-8l1-18z" />
            <path d="M19 54h26" />
          </>
        );
      case 'pilsner':
        return (
          <>
            <path d="M21 8h22l-4 44H25L21 8z" />
            <path d="M21 15c7 2 15 2 22 0" opacity="0.5" />
            <path d="M21 55h22" />
          </>
        );
      case 'ochoko':
        return (
          <>
            <path d="M16 24h32l-4 20c-1 4-5 6-12 6s-11-2-12-6l-4-20z" />
            <path d="M23 50h18v4H23z" />
          </>
        );
      case 'copita':
        return (
          <>
            <path d="M13 26h38c-1 12-9 19-19 19s-18-7-19-19z" />
            <path d="M22 45h20l1 5H21l1-5z" />
          </>
        );
      case 'highball':
      default:
        return (
          <>
            <path d="M21 8h22l-2 46H23L21 8z" />
            <rect x="26" y="20" width="12" height="10" rx="1.5" opacity="0.45" />
            <rect x="26" y="34" width="12" height="10" rx="1.5" opacity="0.45" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke={stroke}
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {renderShape()}
    </svg>
  );
};
