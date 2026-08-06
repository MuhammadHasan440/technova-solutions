// Icons.jsx - Centralized SVG Icon Library
// All icons are React components accepting size, color, className props
// Usage: <Icons.Web size={32} /> or <Icons.Rocket className="my-icon" />

/**
 * Base icon wrapper for consistent sizing
 */
const Icon = ({ children, size = 24, className = '', color = 'currentColor', ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
);

/* ══════════════════════════════════════════════
   TECH / SERVICE ICONS
══════════════════════════════════════════════ */

export const WebIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M2 7h20" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="5" cy="5" r="0.5" fill="currentColor" />
    <circle cx="8" cy="5" r="0.5" fill="currentColor" />
    <circle cx="11" cy="5" r="0.5" fill="currentColor" />
  </Icon>
);

export const MobileIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <rect x="5" y="2" width="14" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M10 18h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M5 6h14" stroke="currentColor" strokeWidth="1.5" />
  </Icon>
);

export const AIIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M12 2a4 4 0 0 1 4 4v1h1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1v1a4 4 0 0 1-8 0v-1H7a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1V6a4 4 0 0 1 4-4z" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="9" cy="10" r="1" fill="currentColor" />
    <circle cx="15" cy="10" r="1" fill="currentColor" />
    <path d="M9 14s1 1.5 3 1.5 3-1.5 3-1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M12 2v-1M8 3.5l-.5-.87M16 3.5l.5-.87" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </Icon>
);

export const CloudIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </Icon>
);

export const DesignIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <circle cx="13.5" cy="6.5" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="17.5" cy="10.5" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="8.5" cy="7.5" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="6.5" cy="12.5" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="12" cy="16" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    <path d="M12 16c-2-3-5.5-4-6-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </Icon>
);

export const SecurityIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

export const DataIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M18 20V10M12 20V4M6 20v-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </Icon>
);

export const DevOpsIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" stroke="currentColor" strokeWidth="1.5" />
    <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M2 12h2M20 12h2M12 2v2M12 20v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </Icon>
);

/* ══════════════════════════════════════════════
   FEATURE / VALUE ICONS
══════════════════════════════════════════════ */

export const RocketIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </Icon>
);

export const TrophyIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M6 9H3.5a2.5 2.5 0 0 0 0 5H6M18 9h2.5a2.5 2.5 0 0 1 0 5H18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M6 4h12v8a6 6 0 0 1-12 0V4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M8 20h8M12 16v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </Icon>
);

export const SupportIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M20 16.7a2 2 0 0 0-2-2h-1a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2 6 6 0 0 0 6-6V9A8 8 0 0 0 4 9v6a6 6 0 0 0 6 6 2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </Icon>
);

export const ChartIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M3 3v18h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M7 16l4-4 4 4 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

export const LightningIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

export const HandshakeIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M12 5.36L8.87 8.5a2.13 2.13 0 0 0 0 3l1.5 1.5 2.62-2.62" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

export const SparkleIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5L12 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M5 17l.75 2.25L8 20l-2.25.75L5 23l-.75-2.25L2 20l2.25-.75L5 17z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M19 2l.5 1.5L21 4l-1.5.5L19 6l-.5-1.5L17 4l1.5-.5L19 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </Icon>
);

export const GlobeIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke="currentColor" strokeWidth="1.5" />
  </Icon>
);

export const LeafIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M2 22c5.5-5.5 7-12 7-12s-6.5 1.5-9 9M22 2s-2 10-10 10c0 0-1.5-8 10-10z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M2 22l8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </Icon>
);

export const TargetIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M22 12h-4M6 12H2M12 6V2M12 22v-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </Icon>
);

export const TelescopeIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M14 6l-8 4M6 10l8-4M2 12l4-2M22 4l-8 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M12 10l2 2-4 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10 20h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="18" cy="6" r="2" stroke="currentColor" strokeWidth="1.5" />
  </Icon>
);

export const DiamondIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.58a2.41 2.41 0 0 0 3.41 0l7.58-7.58a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0l-7.59 7.59z" stroke="currentColor" strokeWidth="1.5" />
    <path d="M8 6l-4 4 8 8 8-8-4-4" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </Icon>
);

export const CalendarIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </Icon>
);

export const UsersIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

/* ══════════════════════════════════════════════
   CONTACT / UI ICONS
══════════════════════════════════════════════ */

export const LocationIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
  </Icon>
);

export const PhoneIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </Icon>
);

export const MailIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M22 6l-10 7L2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

export const ChatIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M8 10h.01M12 10h.01M16 10h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </Icon>
);

export const SearchIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.5" />
    <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </Icon>
);

export const BuildingIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10 6h4M10 10h4M10 14h4M10 18h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </Icon>
);

export const LinkIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

/* ══════════════════════════════════════════════
   THEME / NAV ICONS
══════════════════════════════════════════════ */

export const MoonIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

export const SunIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5" />
    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </Icon>
);

export const ArrowUpIcon = ({ size = 20, className }) => (
  <Icon size={size} className={className}>
    <path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

export const ArrowRightIcon = ({ size = 16, className }) => (
  <Icon size={size} className={className}>
    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

export const CheckIcon = ({ size = 12, className }) => (
  <Icon size={size} className={className}>
    <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

export const StarIcon = ({ size = 18, className, filled = false }) => (
  <Icon size={size} className={className}>
    <polygon
      points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill={filled ? 'currentColor' : 'none'}
    />
  </Icon>
);

export const PlayIcon = ({ size = 16, className }) => (
  <Icon size={size} className={className}>
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
    <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" />
  </Icon>
);

export const CheckCircleIcon = ({ size = 16, className }) => (
  <Icon size={size} className={className}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M22 4L12 14.01l-3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

export const ZapIcon = ({ size = 16, className }) => (
  <Icon size={size} className={className}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

export const ShieldCheckIcon = ({ size = 16, className }) => (
  <Icon size={size} className={className}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

export const RefreshIcon = ({ size = 14, className }) => (
  <Icon size={size} className={className}>
    <path d="M23 4v6h-6M1 20v-6h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

/* ══════════════════════════════════════════════
   TECH STACK ICON REPRESENTATIONS
══════════════════════════════════════════════ */

export const ReactTechIcon = ({ size, className }) => (
  <Icon size={size} className={className} viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.5" fill="none" transform="rotate(60 12 12)"/>
    <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.5" fill="none" transform="rotate(120 12 12)"/>
  </Icon>
);

export const NodeIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M12 22V12M2 7l10 5 10-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </Icon>
);

export const PythonIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M12 2C8.13 2 8 4 8 4v4h8s2-.13 2-4c0 0-.13-2-4-2H12zM8 4v4H4s-2 .13-2 4c0 4 2 4 2 4h2v-2s0-2 2-2h8s2 0 2-2V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="10" cy="6" r="1" fill="currentColor" />
    <path d="M12 22c3.87 0 4-2 4-2v-4H8s-2 .13-2 4c0 0 .13 2 4 2h2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="14" cy="18" r="1" fill="currentColor" />
  </Icon>
);

export const DockerIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M22 11c.5-3.5-2-7-5.5-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M2 11h14s1 0 1 1v3a4 4 0 0 1-8 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="4" y="7" width="3" height="3" rx="0.5" stroke="currentColor" strokeWidth="1.5" />
    <rect x="8" y="7" width="3" height="3" rx="0.5" stroke="currentColor" strokeWidth="1.5" />
    <rect x="12" y="7" width="3" height="3" rx="0.5" stroke="currentColor" strokeWidth="1.5" />
    <rect x="8" y="4" width="3" height="3" rx="0.5" stroke="currentColor" strokeWidth="1.5" />
    <rect x="12" y="4" width="3" height="3" rx="0.5" stroke="currentColor" strokeWidth="1.5" />
  </Icon>
);

export const DatabaseIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <ellipse cx="12" cy="5" rx="9" ry="3" stroke="currentColor" strokeWidth="1.5" />
    <path d="M21 12c0 1.66-4.03 3-9 3S3 13.66 3 12" stroke="currentColor" strokeWidth="1.5" />
    <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" stroke="currentColor" strokeWidth="1.5" />
  </Icon>
);

export const TypeScriptIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <rect x="2" y="2" width="20" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M8 12H6v-2h6v2h-2v6H8v-6zM13 14c0-1.1.9-2 2-2s2 .9 2 2v2c0 1.1-.9 2-2 2s-2-.9-2-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </Icon>
);

export const GraphQLIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <circle cx="12" cy="2" r="1.5" fill="currentColor" />
    <circle cx="20.66" cy="7" r="1.5" fill="currentColor" />
    <circle cx="20.66" cy="17" r="1.5" fill="currentColor" />
    <circle cx="12" cy="22" r="1.5" fill="currentColor" />
    <circle cx="3.34" cy="17" r="1.5" fill="currentColor" />
    <circle cx="3.34" cy="7" r="1.5" fill="currentColor" />
    <circle cx="12" cy="12" r="2" fill="currentColor" />
  </Icon>
);

export const KubernetesIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M12 2l9 4.5V13L12 22 3 17.5V7L12 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
    <path d="M12 2v4M12 18v4M3 7l3.5 2M17.5 15L21 17M3 17l3.5-2M17.5 9L21 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </Icon>
);

export const BrainIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-1.49-3.7 2.5 2.5 0 0 1 0-5.08 2.5 2.5 0 0 1 0-5.07A2.5 2.5 0 0 1 9.5 2z" stroke="currentColor" strokeWidth="1.5" />
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 1.49-3.7 2.5 2.5 0 0 0 0-5.08 2.5 2.5 0 0 0 0-5.07A2.5 2.5 0 0 0 14.5 2z" stroke="currentColor" strokeWidth="1.5" />
  </Icon>
);

export const RedisIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <ellipse cx="12" cy="8" rx="9" ry="3" stroke="currentColor" strokeWidth="1.5" />
    <path d="M3 8v8c0 1.66 4.03 3 9 3s9-1.34 9-3V8" stroke="currentColor" strokeWidth="1.5" />
    <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" stroke="currentColor" strokeWidth="1.5" />
  </Icon>
);

/* ══════════════════════════════════════════════
   MISC / NOTIFICATION ICONS
══════════════════════════════════════════════ */

export const WarningIcon = ({ size = 16, className }) => (
  <Icon size={size} className={className}>
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M12 9v4M12 17h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </Icon>
);

export const CelebrationIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M5.8 11.3L2 22l10.7-3.79M4 3h.01M22 8h.01M15 2h.01M22 20h.01M22 2l-7.38 14.38A2 2 0 0 1 13 17H9a2 2 0 0 1-1.62-.62L2 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

export const UserIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" />
  </Icon>
);

export const HomeIconSvg = ({ size = 16, className }) => (
  <Icon size={size} className={className}>
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </Icon>
);

export const SendIcon = ({ size = 16, className }) => (
  <Icon size={size} className={className}>
    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

export const AwardIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <circle cx="12" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
    <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </Icon>
);

export const WorkflowIcon = ({ size, className }) => (
  <Icon size={size} className={className}>
    <rect x="3" y="3" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.5" />
    <rect x="17" y="3" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.5" />
    <rect x="10" y="17" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.5" />
    <path d="M7 5h10M12 5v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </Icon>
);

/* Named export object for convenience */
const Icons = {
  Web: WebIcon,
  Mobile: MobileIcon,
  AI: AIIcon,
  Cloud: CloudIcon,
  Design: DesignIcon,
  Security: SecurityIcon,
  Data: DataIcon,
  DevOps: DevOpsIcon,
  Rocket: RocketIcon,
  Trophy: TrophyIcon,
  Support: SupportIcon,
  Chart: ChartIcon,
  Lightning: LightningIcon,
  Handshake: HandshakeIcon,
  Sparkle: SparkleIcon,
  Globe: GlobeIcon,
  Leaf: LeafIcon,
  Target: TargetIcon,
  Telescope: TelescopeIcon,
  Diamond: DiamondIcon,
  Calendar: CalendarIcon,
  Users: UsersIcon,
  Location: LocationIcon,
  Phone: PhoneIcon,
  Mail: MailIcon,
  Chat: ChatIcon,
  Search: SearchIcon,
  Building: BuildingIcon,
  LinkIcon: LinkIcon,
  Moon: MoonIcon,
  Sun: SunIcon,
  ArrowUp: ArrowUpIcon,
  ArrowRight: ArrowRightIcon,
  Check: CheckIcon,
  Star: StarIcon,
  Play: PlayIcon,
  CheckCircle: CheckCircleIcon,
  Zap: ZapIcon,
  ShieldCheck: ShieldCheckIcon,
  Refresh: RefreshIcon,
  ReactTech: ReactTechIcon,
  Node: NodeIcon,
  Python: PythonIcon,
  Docker: DockerIcon,
  Database: DatabaseIcon,
  TypeScript: TypeScriptIcon,
  GraphQL: GraphQLIcon,
  Kubernetes: KubernetesIcon,
  Brain: BrainIcon,
  Redis: RedisIcon,
  Warning: WarningIcon,
  Celebration: CelebrationIcon,
  User: UserIcon,
  Home: HomeIconSvg,
  Send: SendIcon,
  Award: AwardIcon,
  Workflow: WorkflowIcon,
};

export default Icons;
