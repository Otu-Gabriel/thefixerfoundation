export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  const navy = light ? "#ffffff" : "#0B2148";
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 64 64" className={compact ? "h-9 w-9" : "h-11 w-11"} aria-hidden>
        <path
          fill={navy}
          d="M32 16c-3.2-6.2-12.4-7.4-16.6-2.4C11 18.4 12.2 25 16.8 29.2L32 43l15.2-13.8C51.8 25 53 18.4 48.6 13.6 44.4 8.6 35.2 9.8 32 16z"
        />
        <path
          fill="#F39212"
          d="M8 38.5c7.2.4 12.6 4.6 17 10.2 1.4 1.8 3.4 4.3 6.2 4.3h9.2c6.6 0 12.2-2.6 16.2-7.2-6.4.8-11.6-.6-16.4-3.6-3.4-2.1-7.4-5-11-7.2C24.6 32.6 16.8 34.2 10.2 37c-.8.3-1.6.8-2.2 1.5z"
        />
      </svg>
      <span className="leading-none">
        <span className="block font-sans text-[13px] font-bold tracking-[0.16em]" style={{ color: navy }}>
          THE FIXER
        </span>
        <span className="mt-0.5 block font-sans text-[13px] font-bold tracking-[0.16em]" style={{ color: navy }}>
          FOUNDATION
        </span>
        {!compact && (
          <span className="mt-1 block text-[8px] font-semibold tracking-[0.14em]" style={{ color: navy }}>
            BE THE FIX, EMPOWERING YOU!
          </span>
        )}
      </span>
    </span>
  );
}

export function BrandRule({ className = "" }: { className?: string }) {
  return (
    <div className={`flex h-[3px] ${className}`} aria-hidden>
      <div className="h-full flex-1 bg-navy" />
      <div className="h-full w-12 bg-orange" />
    </div>
  );
}
