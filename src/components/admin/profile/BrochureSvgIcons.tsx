"use client";

import React from "react";
import type { IconKey } from "@/modules/profile/icons";

export function BrochureIconSvg({
  name,
  size = 18,
  color = "currentColor",
  strokeWidth = 1.85,
}: {
  name: IconKey;
  size?: number;
  color?: string;
  strokeWidth?: number;
}) {
  const renderPath = () => {
    switch (name) {
      case "building":
        return (
          <>
            <rect x="4" y="3" width="16" height="18" rx="2" />
            <path d="M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1M9 21v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
          </>
        );
      case "phone":
        return (
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        );
      case "globe":
        return (
          <>
            <circle cx="12" cy="12" r="10" />
            <path d="M2 12h20" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          </>
        );
      case "mapPin":
        return (
          <>
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </>
        );
      case "mail":
        return (
          <>
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </>
        );
      case "userCheck":
        return (
          <>
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <polyline points="16 11 18 13 22 9" />
          </>
        );
      case "tax":
        return (
          <>
            <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
            <path d="M8 7h8M8 11h8M8 15h5" />
          </>
        );
      case "connect":
        return (
          <>
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98" />
          </>
        );
      case "shield":
        return (
          <>
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
          </>
        );
      case "sliders":
        return (
          <>
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="18" y2="18" />
            <circle cx="8" cy="6" r="2" fill="currentColor" />
            <circle cx="16" cy="12" r="2" fill="currentColor" />
            <circle cx="10" cy="18" r="2" fill="currentColor" />
          </>
        );
      case "chart":
        return (
          <>
            <path d="M3 3v18h18" />
            <path d="m19 9-5 5-4-4-3 3" />
          </>
        );
      case "award":
        return (
          <>
            <circle cx="12" cy="8" r="6" />
            <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
          </>
        );
      case "savings":
        return (
          <>
            <circle cx="12" cy="12" r="9" />
            <path d="M14.5 9.5c-.5-.8-1.4-1.2-2.5-1.2-1.5 0-2.5.8-2.5 1.8 0 1.2 1 1.6 2.7 2 1.7.4 2.6.9 2.6 2.1 0 1.2-1.1 2-2.7 2-1.3 0-2.3-.5-2.8-1.3M12 6.5v11" />
          </>
        );
      case "truck":
        return (
          <>
            <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
            <path d="M15 18H9" />
            <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
            <circle cx="17" cy="18" r="2" />
            <circle cx="7" cy="18" r="2" />
          </>
        );
      case "compass":
        return (
          <>
            <circle cx="12" cy="12" r="10" />
            <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
          </>
        );
      case "zap":
        return <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />;
      case "fileCheck":
        return (
          <>
            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
            <path d="M14 2v4a2 2 0 0 0 2 2h4" />
            <path d="m9 15 2 2 4-4" />
          </>
        );
      case "radar":
        return (
          <>
            <path d="M19.07 4.93A10 10 0 0 0 6.99 3.34" />
            <path d="M4 6h.01" />
            <path d="M2.29 9.62A10 10 0 1 0 21.31 8.35" />
            <path d="M16.24 7.76A6 6 0 1 0 8.23 16.67" />
            <circle cx="12" cy="12" r="2" />
            <path d="m13.41 10.59 5.66-5.66" />
          </>
        );
      case "wheel":
        return (
          <>
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="2.5" />
            <path d="M12 3v6.5M4.2 16.5l5.6-3.2M19.8 16.5l-5.6-3.2" />
          </>
        );
      case "ship":
        return (
          <>
            <path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
            <path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76" />
            <path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6" />
            <path d="M12 1v4" />
          </>
        );
      case "clock":
      default:
        return (
          <>
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </>
        );
    }
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {renderPath()}
    </svg>
  );
}

export function CorridorBackdropSvg() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 760 220"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <pattern id="gtDotMapStudio" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.4" fill="#005B9E" opacity="0.13" />
        </pattern>
      </defs>
      <rect width="760" height="220" fill="url(#gtDotMapStudio)" />
      <path
        d="M55,155 Q175,90 315,120 T570,70 T710,95"
        fill="none"
        stroke="#005B9E"
        strokeWidth="1.4"
        strokeDasharray="5 5"
        opacity="0.22"
      />
      <path
        d="M120,190 Q285,155 430,115 T690,145"
        fill="none"
        stroke="#D95B00"
        strokeWidth="1.3"
        strokeDasharray="4 5"
        opacity="0.22"
      />
      <circle cx="185" cy="115" r="4" fill="#005B9E" opacity="0.24" />
      <circle cx="380" cy="112" r="5" fill="#D95B00" opacity="0.25" />
      <circle cx="570" cy="70" r="4" fill="#005B9E" opacity="0.24" />
    </svg>
  );
}

export function HumanPictogramsRow() {
  return (
    <div className="org-pictograms">
      {Array.from({ length: 20 }, (_, i) => {
        const fill = i % 4 === 1 ? "#38BDF8" : "#D95B00";
        return (
          <svg
            key={i}
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="36"
            viewBox="0 0 20 44"
            aria-hidden="true"
          >
            <circle cx="10" cy="5.5" r="3.8" fill={fill} />
            <path
              d="M4.2 12.5C4.2 10.6 5.8 9.2 7.8 9.2h4.4c2 0 3.6 1.4 3.6 3.3v11.2c0 1-.8 1.8-1.8 1.8h-.5V40.5c0 1.1-.8 2-1.8 2s-1.7-.9-1.7-2V28.5H10v12c0 1.1-.8 2-1.7 2s-1.8-.9-1.8-2V25.5H6c-1 0-1.8-.8-1.8-1.8V12.5Z"
              fill={fill}
            />
          </svg>
        );
      })}
    </div>
  );
}
