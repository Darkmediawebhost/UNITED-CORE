interface DivisionIconProps {
  slug: string;
  className?: string;
}

/**
 * Custom 1.75px-stroke geometric engineering emblems tailored to each UNITED CORE division.
 */
export function DivisionIcon({ slug, className = "h-6 w-6" }: DivisionIconProps) {
  switch (slug) {
    case "civil-construction":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
          <path d="M3 20h18" />
          <path d="M5 20V8l7-4 7 4v12" />
          <path d="M9 20v-7h6v7" />
          <path d="M9 9h6" />
        </svg>
      );
    case "architectural-finishing":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" />
          <path d="M9 4v16" />
          <path d="M15 4v16" />
          <path d="M3 12h18" />
        </svg>
      );
    case "doors-cabinets-joinery":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
          <rect x="4" y="3" width="10" height="18" />
          <path d="M11 12h.5" />
          <rect x="14" y="6" width="6" height="15" />
          <path d="M14 13h6" />
        </svg>
      );
    case "specialized-installations":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" />
          <circle cx="12" cy="12" r="4" />
          <path d="M12 4v4M12 16v4M4 12h4M16 12h4" />
        </svg>
      );
    case "utility-integration":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
          <path d="M3 7h7l3 4h8" />
          <path d="M3 17h6l4-6" />
          <circle cx="13" cy="11" r="2" />
          <circle cx="20" cy="11" r="1.5" />
          <path d="M15 17h6" />
        </svg>
      );
    case "building-materials":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
          <path d="M4 17l8 4 8-4" />
          <path d="M4 12l8 4 8-4" />
          <path d="M12 3l8 4-8 4-8-4 8-4z" />
        </svg>
      );
    case "manpower-equipment":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
          <path d="M4 15a8 8 0 0 1 16 0" />
          <path d="M12 5v4" />
          <path d="M3 15h18" />
          <path d="M6 19h12" />
        </svg>
      );
    case "maintenance-rehabilitation":
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
          <path d="M4 20L15 9" />
          <path d="M13 7l4-4 4 4-4 4-4-4z" />
          <path d="M5 11V5h6" />
        </svg>
      );
  }
}
