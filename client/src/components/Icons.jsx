import React from 'react';

const baseProps = (size) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.85,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
});

export function PawIcon({ size = 20 }) {
  return (
    <svg {...baseProps(size)}>
      <circle cx="7" cy="9" r="2" />
      <circle cx="12" cy="6.5" r="2" />
      <circle cx="17" cy="9" r="2" />
      <circle cx="5.5" cy="14" r="1.7" />
      <path d="M12 12.2c-3 0-5.2 2.4-5.2 4.6 0 1.6 1.2 2.7 2.8 2.7 1.1 0 1.7-.4 2.4-.4s1.3.4 2.4.4c1.6 0 2.8-1.1 2.8-2.7 0-2.2-2.2-4.6-5.2-4.6Z" />
    </svg>
  );
}

export function HeartHandIcon({ size = 20 }) {
  return (
    <svg {...baseProps(size)}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

export function ShieldIcon({ size = 20 }) {
  return (
    <svg {...baseProps(size)}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function UsersIcon({ size = 20 }) {
  return (
    <svg {...baseProps(size)}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

export function StethoscopeIcon({ size = 20 }) {
  return (
    <svg {...baseProps(size)}>
      <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
      <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
      <circle cx="20" cy="10" r="2" />
    </svg>
  );
}

export function BowlIcon({ size = 20 }) {
  return (
    <svg {...baseProps(size)}>
      <path d="M3 11h18a9 9 0 0 1-9 9 9 9 0 0 1-9-9Z" />
      <path d="M7 7c0-1.5 1-2.5 1-4" />
      <path d="M12 7c0-1.5 1-2.5 1-4" />
      <path d="M17 7c0-1.5 1-2.5 1-4" />
    </svg>
  );
}

export function AmbulanceIcon({ size = 20 }) {
  return (
    <svg {...baseProps(size)}>
      <path d="M10 10H6" />
      <path d="M8 8v4" />
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M14 9h4l4 4v5h-3" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </svg>
  );
}

export function PhoneIcon({ size = 18 }) {
  return (
    <svg {...baseProps(size)}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

export function MailIcon({ size = 18 }) {
  return (
    <svg {...baseProps(size)}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function MapPinIcon({ size = 18 }) {
  return (
    <svg {...baseProps(size)}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function WhatsAppIcon({ size = 18 }) {
  return (
    <svg {...baseProps(size)}>
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21Z" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1Zm0 0a5 5 0 0 0 5 5m0 0h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1Z" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 16 }) {
  return (
    <svg {...baseProps(size)}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function CheckIcon({ size = 14 }) {
  return (
    <svg {...baseProps(size)}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function ChevronDownIcon({ size = 14 }) {
  return (
    <svg {...baseProps(size)}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function InstagramIcon({ size = 16 }) {
  return (
    <svg {...baseProps(size)}>
      <rect width="20" height="20" x="2" y="2" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function YouTubeIcon({ size = 16 }) {
  return (
    <svg {...baseProps(size)}>
      <rect width="20" height="14" x="2" y="5" rx="4" />
      <path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function AlertIcon({ size = 20 }) {
  return (
    <svg {...baseProps(size)}>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  );
}
