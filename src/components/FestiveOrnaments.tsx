export function HollyDivider() {
  return (
    <div className="festive-divider" aria-hidden="true">
      <span className="festive-divider-line" />
      <svg
        width="54"
        height="24"
        viewBox="0 0 54 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="festive-divider-svg"
      >
        <path
          d="M27 12C22 6 14 5 9 9C13 13 19 15 27 12Z"
          fill="#1b4d38"
          stroke="#d4af37"
          strokeWidth="1"
        />
        <path
          d="M27 12C32 6 40 5 45 9C41 13 35 15 27 12Z"
          fill="#1b4d38"
          stroke="#d4af37"
          strokeWidth="1"
        />
        <circle cx="24" cy="14" r="2.6" fill="#c8102e" />
        <circle cx="30" cy="14" r="2.6" fill="#c8102e" />
        <circle cx="27" cy="10.5" r="2.8" fill="#e61c3d" />
        <circle cx="26.2" cy="9.7" r="0.8" fill="#ffffff" fillOpacity="0.7" />
      </svg>
      <span className="festive-divider-line" />
    </div>
  );
}

export function StarOrnament({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="star-ornament"
    >
      <path
        d="M12 1.5L14.2 9.2L22 11.5L14.2 13.8L12 21.5L9.8 13.8L2 11.5L9.8 9.2L12 1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function HeaderFairyLights() {
  return <div className="header-garland" aria-hidden="true" />;
}
