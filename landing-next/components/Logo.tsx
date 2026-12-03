export default function Logo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="22" height="22" rx="7" fill="#FFD60A" />
      <rect x="5" y="7" width="14" height="10" rx="3" fill="#0A0A0C" />
      <circle cx="12" cy="12" r="3" fill="#FFD60A" />
      <circle cx="12" cy="12" r="1.2" fill="#0A0A0C" />
    </svg>
  );
}
