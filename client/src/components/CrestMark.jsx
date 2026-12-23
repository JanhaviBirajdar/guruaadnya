import React from 'react';
import { TRUST_LOGO } from '../data/mediaAssets.js';

/**
 * Official Guru Aadnya Charitable Trust circular emblem logo.
 */
export function CrestMark({ size = 44, tone = 'dark' }) {
  const borderColor =
    tone === 'light' ? 'rgba(232, 180, 90, 0.7)' : 'rgba(35, 75, 54, 0.25)';

  return (
    <img
      src={TRUST_LOGO}
      alt="Guru Aadnya Charitable Trust official emblem"
      width={size}
      height={size}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        objectFit: 'cover',
        flexShrink: 0,
        border: `1.5px solid ${borderColor}`,
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.14)',
        backgroundColor: '#f36c08',
      }}
    />
  );
}
