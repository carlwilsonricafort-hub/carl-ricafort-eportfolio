import * as React from "react";

interface IconProps {
  name: string;
  className?: string;
}

export function SkillIcon({ name, className = "h-3.5 w-3.5 shrink-0" }: IconProps) {
  const key = name.trim().toLowerCase();

  switch (key) {
    case "html/css":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#E34F26" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
          <path fill="#EF652A" d="M12 3.5v16.9l6-1.6 1.3-15.3H12z" />
          <path
            fill="#FFFFFF"
            d="M7 7h10l-.3 2.5H9.6l.2 2.4h6.6l-.6 6.1L12 19l-3.8-1-.3-3h2.3l.1 1.4 1.7.5 1.7-.5.2-2.2H7.6L7 7z"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="22" height="22" x="1" y="1" rx="3" fill="#F7DF1E" />
          <path
            fill="#18181B"
            d="M10.7 16.4c0 1.7-1 2.6-2.6 2.6-1.2 0-2-.6-2.4-1.4l1.3-.8c.2.5.5.8 1 .8.5 0 .9-.2.9-1.1V10h1.8v6.4zm5.2 2.6c-1.5 0-2.5-.7-3-1.7l1.3-.8c.4.6.8 1 1.7 1 .7 0 1.2-.3 1.2-.8 0-.6-.5-.8-1.3-1.1l-.5-.2c-1.3-.5-2.1-1.2-2.1-2.6 0-1.3 1-2.3 2.6-2.3 1.1 0 1.9.4 2.5 1.4l-1.3.8c-.3-.5-.6-.7-1.1-.7-.5 0-.9.3-.9.7 0 .5.3.7 1.1 1l.5.2c1.5.6 2.4 1.2 2.4 2.7 0 1.5-1.2 2.4-3.1 2.4z"
          />
        </svg>
      );

    case "jquery":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M5 12.5c1.8 4.4 6.5 6.8 11.4 5.5"
            stroke="#0769AD"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M8.5 8.5c1.4 3.4 5.1 5.3 9 4.3"
            stroke="#0769AD"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M12.5 5.2c1 2.2 3.3 3.4 5.8 2.8"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "ajax":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M4 9h14m0 0-3.5-3.5M18 9l-3.5 3.5"
            stroke="#38BDF8"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 15H6m0 0 3.5-3.5M6 15l3.5 3.5"
            stroke="#0284C7"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "php":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="11" ry="7" fill="#777BB4" />
          <text
            x="12"
            y="14.7"
            textAnchor="middle"
            fontSize="7.8"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            fill="#FFFFFF"
          >
            php
          </text>
        </svg>
      );

    case "codeigniter 4":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#EF4223"
            d="M12.6 2.2c.6 2.8-1.1 4.8-2.6 6.4-1.6 1.7-3.4 3.5-3.4 6.4 0 3.4 2.5 6.3 5.9 6.8-1.4-1-2.2-2.4-2.2-4 0-1.9 1.1-3.1 2.2-4.3.7-.7 1.3-1.4 1.7-2.4.7 1.4 1.9 2.4 2.4 4.1.6 2.1-.1 4.4-1.9 6.2 3.4-1.2 5.7-4.2 5.7-7.9 0-4.9-3.9-8.8-7.8-11.3z"
          />
        </svg>
      );

    case "python":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 2C8.6 2 8.8 3.4 8.8 3.4v2.3h3.2v.7H6.5S3 6.1 3 10.6s2.8 4.3 2.8 4.3h1.7v-2.1s-.1-2.8 2.8-2.8h4.8s2.7 0 2.7-2.6V4.5S18.2 2 11.9 2zm-1.6 1.5a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 22c3.3 0 3.1-1.4 3.1-1.4v-2.3H12v-.7h5.5s3.5.3 3.5-4.2-2.8-4.3-2.8-4.3h-1.7v2.1s.1 2.8-2.8 2.8H8.9s-2.7 0-2.7 2.6v2.9S5.8 22 12.1 22zm1.6-1.5a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z"
          />
        </svg>
      );

    case "c#":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#512BD4"
            d="M12 1.5 21 6.7v10.6L12 22.5 3 17.3V6.7L12 1.5z"
          />
          <text
            x="12"
            y="15"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            fill="#FFFFFF"
          >
            C#
          </text>
        </svg>
      );

    case "java":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M9.5 4.2c1.2 1.2-1.2 2.2 0 3.6M13.2 3.5c1.2 1.3-1.2 2.4 0 4"
            stroke="#EA2D2E"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M5 10h11v4.5a4.5 4.5 0 0 1-4.5 4.5h-2A4.5 4.5 0 0 1 5 14.5V10z"
            fill="#007396"
          />
          <path
            d="M16 11h1.8a2.2 2.2 0 0 1 0 4.4H16"
            stroke="#007396"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M4.5 21h12"
            stroke="#EA2D2E"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "rest apis":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M8 7 3.5 12 8 17M16 7l4.5 5-4.5 5M13.5 5l-3 14"
            stroke="#10B981"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "sql":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="3" fill="#3B82F6" />
          <path
            d="M4.5 5.5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6"
            stroke="#3B82F6"
            strokeWidth="2"
          />
          <path
            d="M4.5 11.5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6"
            stroke="#2563EB"
            strokeWidth="2"
          />
        </svg>
      );

    case "mysql":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <ellipse cx="12" cy="6" rx="7.5" ry="2.8" fill="#00758F" />
          <path
            d="M4.5 6v5.5c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6"
            stroke="#00758F"
            strokeWidth="2"
          />
          <path
            d="M4.5 11.5V17c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-5.5"
            stroke="#F29111"
            strokeWidth="2"
          />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#F05032"
            d="M21.6 11.1 12.9 2.4a1.3 1.3 0 0 0-1.8 0L9.3 4.2l2.3 2.3a1.6 1.6 0 0 1 2 2l2.2 2.2a1.6 1.6 0 1 1-.9.9l-2.1-2.1v5.5a1.6 1.6 0 1 1-1.3 0V9.4a1.6 1.6 0 0 1-.9-2.1L8.4 5.1 2.4 11.1a1.3 1.3 0 0 0 0 1.8l8.7 8.7a1.3 1.3 0 0 0 1.8 0l8.7-8.7a1.3 1.3 0 0 0 0-1.8z"
          />
        </svg>
      );

    case "vs code":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#007ACC"
            d="M17.5 2.2 7.8 11.1 4 8.2 2.3 9.3l3.6 2.7-3.6 2.7L4 15.8l3.8-2.9 9.7 8.9 4.2-2V4.2l-4.2-2zm0 5.1v9.4L11.7 12l5.8-4.7z"
          />
        </svg>
      );

    case "xampp":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="22" height="22" x="1" y="1" rx="4" fill="#FB7A24" />
          <path
            fill="#FFFFFF"
            d="M7.4 6.5h2.7l1.9 3.6 1.9-3.6h2.7L13.5 12l3.3 5.5h-2.8L12 13.8l-2 3.7H7.2L10.5 12 7.4 6.5z"
          />
        </svg>
      );

    case "pc troubleshooting":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-5.3 5.3a1.5 1.5 0 1 0 2.1 2.1l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.1-2.1 2.3-2.3z"
            stroke="#F59E0B"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "windows os":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#0078D4" d="M2 4.3 11 3v8.4H2V4.3zm10.2-1.5L22 1.5v9.9h-9.8V2.8zM2 12.6h9V21l-9-1.3v-7.1zm10.2 0H22v9.9l-9.8-1.3v-8.6z" />
        </svg>
      );

    case "networking basics":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <circle cx="12" cy="5" r="2.5" stroke="#06B6D4" strokeWidth="2" />
          <circle cx="5.5" cy="18" r="2.5" stroke="#06B6D4" strokeWidth="2" />
          <circle cx="18.5" cy="18" r="2.5" stroke="#06B6D4" strokeWidth="2" />
          <path
            d="M12 7.5v4.5m0 0-5 4m5-4 5 4"
            stroke="#06B6D4"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "hardware setup":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <rect x="6" y="6" width="12" height="12" rx="2" stroke="#8B5CF6" strokeWidth="2" />
          <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" fill="#8B5CF6" />
          <path
            d="M9 2.5V6m6-3.5V6M9 18v3.5m6-3.5v3.5M2.5 9H6m-3.5 6H6m12-6h3.5M18 15h3.5"
            stroke="#8B5CF6"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "system diagnostics":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <rect x="2.5" y="4" width="19" height="13" rx="2" stroke="#22C55E" strokeWidth="2" />
          <path
            d="M6 11h2.5l1.5-3 2.5 5 1.5-2h4M8.5 20h7M12 17v3"
            stroke="#22C55E"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "end-user support":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M4 13v-1a8 8 0 0 1 16 0v1"
            stroke="#EC4899"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect x="3" y="12.5" width="3.5" height="5.5" rx="1.5" stroke="#EC4899" strokeWidth="1.9" />
          <rect x="17.5" y="12.5" width="3.5" height="5.5" rx="1.5" stroke="#EC4899" strokeWidth="1.9" />
          <path
            d="M19 18v1a2.5 2.5 0 0 1-2.5 2.5H13"
            stroke="#EC4899"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );

    case "cybersecurity basics":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M12 2.5 4.5 5.5v6c0 4.6 3.2 8.7 7.5 10 4.3-1.3 7.5-5.4 7.5-10v-6L12 2.5z"
            stroke="#14B8A6"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="m9 12 2 2 4-4"
            stroke="#14B8A6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
  }
}

export function SkillCategoryIcon({
  name,
  className = "h-5 w-5 shrink-0 text-muted-foreground",
}: IconProps) {
  switch (name.trim().toLowerCase()) {
    case "frontend":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <rect x="3" y="4" width="18" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M3 9h18M9 13l-2 2 2 2m6-4 2 2-2 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "backend":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <rect x="3" y="4" width="18" height="6" rx="1.8" stroke="currentColor" strokeWidth="1.8" />
          <rect x="3" y="14" width="18" height="6" rx="1.8" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="7" cy="7" r="1" fill="currentColor" />
          <circle cx="7" cy="17" r="1" fill="currentColor" />
        </svg>
      );
    case "databases":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <ellipse cx="12" cy="6" rx="7.5" ry="2.8" stroke="currentColor" strokeWidth="1.8" />
          <path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case "tools":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-5.3 5.3a1.5 1.5 0 1 0 2.1 2.1l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.1-2.1 2.3-2.3z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "it support":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path d="M4 13v-1a8 8 0 0 1 16 0v1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="3" y="12.5" width="3.5" height="5.5" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="17.5" y="12.5" width="3.5" height="5.5" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M19 18v1a2.5 2.5 0 0 1-2.5 2.5H13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}
