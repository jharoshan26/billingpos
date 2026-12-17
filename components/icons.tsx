import type { SVGProps } from "react";

/** Brand mark — the purple rounded square with the "P" swoosh. */
export function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 34 34" aria-hidden="true">
      <rect width="34" height="34" rx="10" fill="#6B4FA0" />
      <path
        d="M9 22c0-6 3-11 8-11s8 4 8 8-3 6-6 6h-3"
        fill="none"
        stroke="#F3EBDD"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="16" cy="25" r="2.4" fill="#F3EBDD" />
    </svg>
  );
}

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base(size = 24): SVGProps<SVGSVGElement> {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };
}

export function IconPhone({ size = 18, ...p }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={2} {...p}>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  );
}

export function IconWhatsApp({ size = 20, ...p }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={2} {...p}>
      <path d="M4 20l1.5-4A8 8 0 1 1 9 19.5z" />
    </svg>
  );
}

export function IconChevron({ size = 16, ...p }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={2.2} {...p}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function IconWifiOff({ size = 16, ...p }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={2} {...p}>
      <path d="M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M3 3l18 18" />
    </svg>
  );
}

export function IconLock({ size = 24, ...p }: IconProps) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

export function IconBell({ size = 24, ...p }: IconProps) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6zm-2 16a2 2 0 0 0 4 0" />
    </svg>
  );
}

export function IconKitchen({ size = 24, ...p }: IconProps) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M6 3v8a3 3 0 0 0 6 0V3M9 3v18M17 3c-2 2-2 7 0 9v9" />
    </svg>
  );
}

export function IconPeople({ size = 24, ...p }: IconProps) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 6-6s6 2 6 6M16 11a3 3 0 1 0 0-6M22 21c0-4-3-6-6-6" />
    </svg>
  );
}

export function IconCheck({ size = 18, ...p }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={2.4} {...p}>
      <path d="M4 12l5 5L20 6" />
    </svg>
  );
}

export function IconArrow({ size = 18, ...p }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={2.2} {...p}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconMail({ size = 18, ...p }: IconProps) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M3 6h18v12H3zM3 7l9 6 9-6" />
    </svg>
  );
}

export function IconLinkedIn({ size = 18, ...p }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={1.8} {...p}>
      <path d="M4 9h4v11H4zM6 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h4v1.6c.6-1 1.9-1.8 3.5-1.8 3 0 3.5 2 3.5 4.6V20h-4v-5.6c0-1.3 0-2.9-1.8-2.9s-2.2 1.4-2.2 2.8V20h-4z" />
    </svg>
  );
}

export function IconInstagram({ size = 18, ...p }: IconProps) {
  return (
    <svg {...base(size)} {...p}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function IconYouTube({ size = 18, ...p }: IconProps) {
  return (
    <svg {...base(size)} {...p}>
      <rect x="2.5" y="6" width="19" height="12" rx="4" />
      <path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconFacebook({ size = 18, ...p }: IconProps) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M14 7h2V4h-2.5A3.5 3.5 0 0 0 10 7.5V10H8v3h2v7h3v-7h2.2l.8-3H13V7.6c0-.4.3-.6.6-.6z" />
    </svg>
  );
}
