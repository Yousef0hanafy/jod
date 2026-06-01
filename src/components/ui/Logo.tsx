export default function JodLogo({ className = "", size = 40 }: { className?: string; size?: number }) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Jod Logo"
      >
        {/* Outer decorative ring */}
        <circle cx="40" cy="40" r="38" stroke="#C8923A" strokeWidth="2.5" fill="none" />
        <circle cx="40" cy="40" r="33" stroke="#C8923A" strokeWidth="0.75" fill="none" strokeDasharray="4 4" />

        {/* Arabic calligraphy-inspired elegant "ج" */}
        <path
          d="M38 20 C48 20, 56 28, 56 38 C56 48, 48 54, 38 54 C30 54, 24 48, 24 40"
          stroke="#C8923A"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
        {/* Inner accent dot */}
        <circle cx="34" cy="36" r="3" fill="#D4783B" />
        {/* Small accent leaf/petal */}
        <path
          d="M52 26 C55 22, 58 24, 54 28 C52 30, 50 28, 52 26Z"
          fill="#E8C97A"
          opacity="0.8"
        />
      </svg>
      <span className="font-serif text-charcoal tracking-tight" style={{ fontSize: size * 0.65 }}>
        Jod
      </span>
    </div>
  );
}
