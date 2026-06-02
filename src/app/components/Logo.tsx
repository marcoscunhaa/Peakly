interface LogoProps {
  size?: number;
  className?: string;
}

export function Logo({ size = 44, className = "" }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Background with Amazon Orange gradient */}
      <rect width="44" height="44" rx="12" fill="url(#logoGradient)" />

      {/* Chart bars - ascending design */}
      <rect x="10" y="26" width="4" height="8" rx="1.5" fill="white" fillOpacity="0.5" />
      <rect x="16" y="22" width="4" height="12" rx="1.5" fill="white" fillOpacity="0.7" />
      <rect x="22" y="16" width="4" height="18" rx="1.5" fill="white" fillOpacity="0.9" />
      <rect x="28" y="10" width="4" height="24" rx="1.5" fill="white" />

      {/* Peak indicator - small circle at the top */}
      <circle cx="30" cy="8" r="2" fill="white" />

      {/* Amazon Orange gradient definition */}
      <defs>
        <linearGradient id="logoGradient" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF9900" />
          <stop offset="1" stopColor="#E88B00" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function LogoIcon({ size = 24, className = "" }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Simplified version for small sizes */}
      <rect x="3" y="14" width="3" height="7" rx="1" fill="currentColor" fillOpacity="0.5" />
      <rect x="8" y="11" width="3" height="10" rx="1" fill="currentColor" fillOpacity="0.7" />
      <rect x="13" y="7" width="3" height="14" rx="1" fill="currentColor" fillOpacity="0.9" />
      <rect x="18" y="3" width="3" height="18" rx="1" fill="currentColor" />
      <circle cx="19.5" cy="2" r="1.5" fill="currentColor" />
    </svg>
  );
}
