import type { ReactNode } from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

function Svg({
  size = 20,
  className,
  children,
}: {
  size?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function WhatsAppIcon({ size = 18, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

export function CheckIcon({ size = 16, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path d="m5 12.5 4.2 4.2L19 7" />
    </Svg>
  );
}

export function ArrowRightIcon({ size = 17, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path d="M5 12h14m-5.5-5.5L19 12l-5.5 5.5" />
    </Svg>
  );
}

export function MapPinIcon({ size = 20, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z" />
      <circle cx="12" cy="11" r="2.2" />
    </Svg>
  );
}

export function BoltIcon({ size = 20, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
    </Svg>
  );
}

export function TruckIcon({ size = 20, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path d="M10 17h4V5H2v12h3m10 0h3a2 2 0 0 0 2-2v-3.5L17 8h-3v9" />
      <circle cx="7.5" cy="17.5" r="2.25" />
      <circle cx="17.5" cy="17.5" r="2.25" />
    </Svg>
  );
}

export function SparklesIcon({ size = 20, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path d="m12 3 1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7L12 3Z" />
      <path d="M19 15.5 19.8 18l2.2.8-2.2.8L19 22l-.8-2.4-2.2-.8 2.2-.8.8-2.5Z" />
    </Svg>
  );
}

export function ShieldCheckIcon({ size = 20, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </Svg>
  );
}

export function TagIcon({ size = 20, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path d="M20 13.4 13.4 20a2 2 0 0 1-2.8 0L3 12.4V4h8.4L20 12.6a2 2 0 0 1 0 .8Z" />
      <circle cx="7.5" cy="8.5" r="1.25" />
    </Svg>
  );
}

export function UsersIcon({ size = 20, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="3.5" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.85" />
      <path d="M16.5 3.6a3.5 3.5 0 0 1 0 6.8" />
    </Svg>
  );
}

export function HomeIcon({ size = 20, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path d="m3 10.5 9-7.5 9 7.5" />
      <path d="M5.5 9.5V20h13V9.5" />
      <path d="M9.5 20v-5.5h5V20" />
    </Svg>
  );
}

export function BuildingIcon({ size = 20, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <rect x="4" y="3" width="16" height="18" rx="1.5" />
      <path d="M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1M10 21v-3h4v3" />
    </Svg>
  );
}

export function CalendarIcon({ size = 20, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M8 3v4M16 3v4M3 10h18" />
    </Svg>
  );
}

export function WindIcon({ size = 20, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path d="M3 8h11a2.5 2.5 0 1 0-2.5-2.5" />
      <path d="M3 12h15a2.5 2.5 0 1 1-2.5 2.5" />
      <path d="M3 16h8a2 2 0 1 1-2 2" />
    </Svg>
  );
}

export function BedIcon({ size = 20, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <path d="M3 18V7m0 5h18v6M21 18v-4a3 3 0 0 0-3-3h-7v5" />
      <circle cx="7" cy="9.5" r="1.5" />
    </Svg>
  );
}

export function TvIcon({ size = 20, className }: IconProps) {
  return (
    <Svg size={size} className={className}>
      <rect x="3" y="5" width="18" height="12" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </Svg>
  );
}

/**
 * Maps raw emoji strings or semantic icon keys from landing-page configs
 * into uniform 20px outline SVG icons so every page has cohesive editorial iconography.
 */
export function resolveLandingIcon(rawIcon?: string, fallbackIndex = 0): ReactNode {
  const token = (rawIcon ?? '').trim();

  if (token.includes('📍') || token.includes('🗺')) return <MapPinIcon />;
  if (token.includes('⚡') || token.includes('🚀') || token.includes('⏱')) return <BoltIcon />;
  if (token.includes('🚚') || token.includes('🆓') || token.includes('📦')) return <TruckIcon />;
  if (token.includes('✨') || token.includes('🧹') || token.includes('🧺') || token.includes('🧼') || token.includes('🌟') || token.includes('⭐')) return <SparklesIcon />;
  if (token.includes('🛡') || token.includes('✅') || token.includes('🔒') || token.includes('💯') || token.includes('👍')) return <ShieldCheckIcon />;
  if (token.includes('💰') || token.includes('💵') || token.includes('🏷') || token.includes('💸') || token.includes('🧾')) return <TagIcon />;
  if (token.includes('🎓') || token.includes('👨') || token.includes('👩') || token.includes('👥') || token.includes('🙏') || token.includes('🎉') || token.includes('💍')) return <UsersIcon />;
  if (token.includes('🏠') || token.includes('🏡')) return <HomeIcon />;
  if (token.includes('🏨') || token.includes('🏢') || token.includes('🕌') || token.includes('🏛')) return <BuildingIcon />;
  if (token.includes('📅') || token.includes('📆') || token.includes('🗓') || token.includes('🔄')) return <CalendarIcon />;
  if (token.includes('❄') || token.includes('🌬') || token.includes('💨') || token.includes('🌀') || token.includes('🧊')) return <WindIcon />;
  if (token.includes('🛏') || token.includes('🛋') || token.includes('💤')) return <BedIcon />;
  if (token.includes('📺') || token.includes('🖥') || token.includes('🎬')) return <TvIcon />;

  const fallbacks: ReactNode[] = [
    <SparklesIcon key="s" />,
    <TruckIcon key="t" />,
    <ShieldCheckIcon key="sh" />,
    <TagIcon key="tg" />,
  ];
  return fallbacks[fallbackIndex % fallbacks.length];
}
