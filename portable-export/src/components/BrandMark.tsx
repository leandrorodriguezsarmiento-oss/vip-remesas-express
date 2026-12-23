/** Shared VIPLRS / VIP Remesas brand symbol. Keep the mark neutral so it works
 * across the parent brand, product brands, web app and mobile app. */
export function BrandMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="VIPLRS"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="viplrs-mark-gradient" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1677FF" />
          <stop offset="1" stopColor="#0645B8" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="18" fill="#07152F" />
      <path d="M15 18L27.5 46L40 18" fill="none" stroke="url(#viplrs-mark-gradient)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M35 46H48.5C53.2 46 56 43.4 56 39.5C56 35.8 53.2 33 48.5 33H41" fill="none" stroke="#F7FAFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="47.5" cy="18" r="4.5" fill="#D8AD45" />
    </svg>
  );
}
