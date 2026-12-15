export default function Wave({ className = 'text-paper', flip = false }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={`-mb-px block h-10 w-full sm:h-16 ${flip ? 'rotate-180' : ''} ${className}`}
    >
      <path
        fill="currentColor"
        d="M0,40 C120,80 240,0 360,30 C480,60 600,80 720,48 C840,16 960,0 1080,30 C1200,60 1320,70 1440,40 L1440,80 L0,80 Z"
      />
    </svg>
  );
}
