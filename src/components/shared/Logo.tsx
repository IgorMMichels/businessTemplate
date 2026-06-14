interface LogoProps {
  size?: number;
  showName?: boolean;
  className?: string;
}

export function Logo({ size = 40, showName = true, className = '' }: LogoProps) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="48" fill="var(--accent)" />
        <text
          x="50" y="58"
          fontFamily="Georgia, 'Playfair Display', serif"
          fontSize="40"
          fontWeight="700"
          fill="white"
          textAnchor="middle"
          dominantBaseline="middle"
        >
          BN
        </text>
      </svg>
      {showName && (
        <span className="font-bold tracking-tight" style={{ fontFamily: 'var(--font-display)', color: 'var(--ink)' }}>
          Bella Napoli
        </span>
      )}
    </div>
  );
}
