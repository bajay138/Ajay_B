import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  showTagline?: boolean;
  className?: string;
  theme?: 'light' | 'dark' | 'assistive';
}

export const SmartCareLogo: React.FC<LogoProps> = ({
  size = 'md',
  showText = true,
  showTagline = true,
  className = '',
  theme = 'light',
}) => {
  const iconDimensions = {
    sm: { width: 36, height: 36 },
    md: { width: 56, height: 56 },
    lg: { width: 84, height: 84 },
    xl: { width: 140, height: 140 },
  }[size];

  const textSizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl',
    xl: 'text-4xl',
  }[size];

  const taglineClasses = {
    sm: 'text-[9px]',
    md: 'text-[11px]',
    lg: 'text-xs',
    xl: 'text-sm',
  }[size];

  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      {/* SVG Icon matching smart care.png */}
      <div className="relative flex items-center justify-center">
        <svg
          width={iconDimensions.width}
          height={iconDimensions.height}
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-transform duration-300 hover:scale-105"
        >
          <defs>
            {/* Heart Gradient: Royal Blue to Teal to Emerald Green */}
            <linearGradient id="scHeartGrad" x1="20" y1="180" x2="180" y2="20" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1E40AF" />
              <stop offset="35%" stopColor="#0284C7" />
              <stop offset="70%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>

            {/* Hand Gradient: Rich Deep Blue */}
            <linearGradient id="scHandGrad" x1="50" y1="120" x2="150" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>

            {/* Person Figure Gradient: Cyan to Emerald */}
            <linearGradient id="scPersonGrad" x1="70" y1="120" x2="130" y2="60" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="50%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>

            {/* Cross Gradient */}
            <linearGradient id="scCrossGrad" x1="120" y1="50" x2="160" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>

            {/* Glow Filter */}
            <filter id="scSoftGlow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#0284C7" floodOpacity="0.25" />
            </filter>
          </defs>

          {/* Outer Stylized Heart Path */}
          <path
            d="M 100 178 C 88 166 28 122 28 68 C 28 38 52 20 80 20 C 93 20 100 28 100 28 C 100 28 107 20 120 20 C 148 20 172 38 172 68 C 172 90 156 122 135 145"
            stroke="url(#scHeartGrad)"
            strokeWidth="16"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            filter="url(#scSoftGlow)"
          />

          {/* Medical Cross (upper right inside the heart) */}
          <g filter="url(#scSoftGlow)">
            {/* Horizontal bar */}
            <rect x="122" y="52" width="34" height="12" rx="4" fill="url(#scCrossGrad)" />
            {/* Vertical bar */}
            <rect x="133" y="41" width="12" height="34" rx="4" fill="url(#scCrossGrad)" />
          </g>

          {/* Comforting Protective Caring Hand (cupping base) */}
          <path
            d="M 54 116 C 54 116 70 148 104 154 C 134 159 152 138 152 138 C 146 148 132 158 114 158 C 86 158 64 136 54 116 Z"
            fill="url(#scHandGrad)"
          />
          {/* Subtle wrist/palm curve */}
          <path
            d="M 68 128 C 82 144 118 150 144 132 C 140 138 118 152 86 144 C 74 140 68 128 68 128 Z"
            fill="#1E40AF"
            opacity="0.4"
          />

          {/* Joyful Person Figure (head and outstretched celebratory arms) */}
          {/* Head */}
          <circle cx="100" cy="74" r="14" fill="url(#scPersonGrad)" />

          {/* Outstretched Torso & Arms */}
          <path
            d="M 100 95 C 92 95 82 86 68 76 C 65 74 62 76 64 79 C 71 96 82 118 100 128 C 118 118 129 96 136 79 C 138 76 135 74 132 76 C 118 86 108 95 100 95 Z"
            fill="url(#scPersonGrad)"
          />
        </svg>
      </div>

      {/* Typography from the logo: Smart Care */}
      {showText && (
        <div className="mt-1 flex flex-col items-center">
          <div className={`font-extrabold tracking-tight flex items-center gap-1 ${textSizeClasses}`}>
            <span className={theme === 'assistive' ? 'text-blue-900 font-black' : 'text-[#1652C5]'}>
              Smart
            </span>
            <span className={theme === 'assistive' ? 'text-emerald-800 font-black' : 'text-[#059669]'}>
              Care
            </span>
          </div>

          {/* Slogan: — Healthier Today • Brighter Tomorrow — */}
          {showTagline && (
            <div
              className={`mt-0.5 flex items-center gap-1.5 font-semibold text-slate-500 tracking-wide uppercase ${taglineClasses}`}
            >
              <span className="w-3 h-0.5 bg-[#059669] rounded-full inline-block"></span>
              <span>Healthier Today</span>
              <span className="w-1.5 h-1.5 bg-[#059669] rounded-full inline-block"></span>
              <span>Brighter Tomorrow</span>
              <span className="w-3 h-0.5 bg-[#059669] rounded-full inline-block"></span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
