import type { SVGProps } from "react";

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

export const IconWorkflow = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M4 7h7M13 7h7M4 17h7M13 17h7" />
    <circle cx="4" cy="7" r="1.6" />
    <circle cx="20" cy="7" r="1.6" />
    <circle cx="4" cy="17" r="1.6" />
    <circle cx="20" cy="17" r="1.6" />
    <path d="M12 9v6" />
  </svg>
);
export const IconChart = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M21 3v18H3" />
    <path d="M7 17l4-5 3 3 5-7" />
  </svg>
);
export const IconCube = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
    <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
  </svg>
);
export const IconAgent = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="9" r="4" />
    <path d="M5 21a7 7 0 0 1 14 0" />
    <path d="M12 5v-2M9 3h6" />
  </svg>
);
export const IconCloud = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M7 18h10a4 4 0 0 0 .8-7.92A6 6 0 0 0 6.2 11 4 4 0 0 0 7 18z" />
    <path d="M9 13l3 3 3-3M12 9v7" />
  </svg>
);
export const IconBrain = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M9 4a3 3 0 0 0-3 3v1a3 3 0 0 0-2 2.83A3 3 0 0 0 6 14v1a3 3 0 0 0 3 3h1V4H9z" />
    <path d="M15 4a3 3 0 0 1 3 3v1a3 3 0 0 1 2 2.83A3 3 0 0 1 18 14v1a3 3 0 0 1-3 3h-1V4h1z" />
  </svg>
);
export const IconArrowRight = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const IconPlay = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M7 5v14l12-7L7 5z" />
  </svg>
);
export const IconCheck = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);
export const IconChevron = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);
export const IconSpark = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" />
  </svg>
);
export const IconLogo = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 32 32" fill="none" {...p}>
    <rect x="2" y="2" width="28" height="28" rx="8" fill="url(#lg)" />
    <path
      d="M10 22V10l12 12V10"
      stroke="#172B36"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <defs>
      <linearGradient id="lg" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFCB01" />
        <stop offset="1" stopColor="#FF9932" />
      </linearGradient>
    </defs>
  </svg>
);
