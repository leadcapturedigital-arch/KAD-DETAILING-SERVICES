import React from 'react';

interface KadLogoProps {
  variant?: 'header' | 'footer';
  className?: string;
}

export const KadLogo: React.FC<KadLogoProps> = ({ variant = 'header', className = '' }) => {
  const isFooter = variant === 'footer';
  const darkFill = isFooter ? '#F8FAFC' : '#1F2428';
  const roofSecondary = isFooter ? '#94A3B8' : '#64748B';
  const orange = '#F97316';

  return (
    <svg
      viewBox="0 0 320 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="KAD Detailing Services Logo"
    >
      {/* Primary PEB Gable Roof Motif over A & D */}
      <path
        d="M148 25 L194 4 L274 42 L262 42 L194 11 L156 29 Z"
        fill={darkFill}
      />
      {/* Parallel Secondary Roof Beams extending right */}
      <path
        d="M196 4 L214 4 L292 42 L279 42 Z"
        fill={roofSecondary}
      />
      <path
        d="M218 4 L232 4 L308 42 L296 42 Z"
        fill={roofSecondary}
      />

      {/* Letter K - Vibrant Industrial Orange with sharp structural cutout */}
      <path
        d="M16 20 H36 V49 L65 20 H89 L53 53 L91 86 H66 L36 58 V86 H16 V20 Z"
        fill={orange}
      />
      {/* Subtle geometric bevel wedge inside K */}
      <path d="M36 46 L48 34 L48 45 L36 54 Z" fill={roofSecondary} opacity="0.7" />

      {/* Letter A - Dark Charcoal / Crisp White on Footer */}
      <path
        d="M108 86 L137 20 H161 L191 86 H169 L162 70 H136 L129 86 H108 Z M141 55 H157 L149 36 L141 55 Z"
        fill={darkFill}
      />
      {/* Orange structural slant inside A leg */}
      <path d="M126 70 L145 55 H158 L137 70 Z" fill={orange} />

      {/* Letter D - Vibrant Industrial Orange */}
      <path
        d="M202 20 H241 C267 20 284 34 284 53 C284 72 267 86 241 86 H202 V20 Z M223 36 V70 H240 C255 70 263 63 263 53 C263 43 255 36 240 36 H223 Z"
        fill={orange}
      />

      {/* Horizontal Orange Accent Rules flanking DETAILING SERVICES */}
      <rect x="16" y="99" width="38" height="3" rx="1.5" fill={orange} />
      <rect x="266" y="99" width="38" height="3" rx="1.5" fill={orange} />

      {/* DETAILING SERVICES wordmark */}
      <text
        x="160"
        y="105"
        textAnchor="middle"
        fill={darkFill}
        fontFamily="Archivo, Plus Jakarta Sans, sans-serif"
        fontWeight="700"
        fontSize="14.5"
        letterSpacing="4.2"
      >
        DETAILING SERVICES
      </text>
    </svg>
  );
};
