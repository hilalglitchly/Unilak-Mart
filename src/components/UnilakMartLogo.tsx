export function UnilakMartLogo({
  className,
  width,
  height,
  borderless = false,
}: {
  className?: string;
  width?: number;
  height?: number;
  borderless?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      width={width}
      height={height}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {!borderless && (
        <rect
          x="5"
          y="5"
          width="190"
          height="190"
          rx="43"
          fill="#15803D"
          stroke="#111827"
          strokeWidth="10"
        />
      )}
      <rect x="96" y="28" width="8" height="78" rx="4" fill="#111827" />
      <path
        d="M100 28L122 34L100 41Z"
        fill="#FACC15"
        stroke="#111827"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M94 50C73 64 60 84 55 102C69 96 82 96 94 102Z"
        fill="#FEF9C3"
        stroke="#111827"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M103 39C131 53 149 77 151 103C133 96 117 96 103 103Z"
        fill="#FFFFFF"
        stroke="#111827"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M30 108Q100 123 170 108L152 149Q100 156 48 149Z"
        fill="#FACC15"
        stroke="#111827"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <rect x="71" y="124" width="7" height="17" rx="3.5" fill="#111827" />
      <rect x="96.5" y="125" width="7" height="17" rx="3.5" fill="#111827" />
      <rect x="122" y="124" width="7" height="17" rx="3.5" fill="#111827" />
      <circle
        cx="73"
        cy="166"
        r="6.5"
        fill="#FFFFFF"
        stroke="#111827"
        strokeWidth="5"
      />
      <circle
        cx="127"
        cy="166"
        r="6.5"
        fill="#FFFFFF"
        stroke="#111827"
        strokeWidth="5"
      />
    </svg>
  );
}
