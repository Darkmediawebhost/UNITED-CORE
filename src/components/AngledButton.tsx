import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export type ButtonVariant = "amber" | "dark" | "outline-dark" | "outline-light";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  showArrow?: boolean;
  icon?: ReactNode;
}

type LinkButtonProps = BaseProps & {
  to: string;
  href?: never;
  external?: never;
  onClick?: () => void;
  type?: never;
  disabled?: never;
  ariaLabel?: string;
};

type ExternalButtonProps = BaseProps & {
  href: string;
  external?: boolean;
  to?: never;
  onClick?: () => void;
  type?: never;
  disabled?: never;
  ariaLabel?: string;
};

type ActionButtonProps = BaseProps & {
  to?: never;
  href?: never;
  external?: never;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
};

const variantClasses: Record<
  ButtonVariant,
  { base: string; borderRing: string; sweep: string; hoverText: string }
> = {
  amber: {
    base: "bg-core-amber text-core-black shadow-sm",
    borderRing: "bg-core-amber group-hover:bg-core-black",
    sweep: "bg-core-black",
    hoverText: "group-hover:text-core-white",
  },
  dark: {
    base: "bg-core-black text-core-white shadow-sm",
    borderRing: "bg-core-black group-hover:bg-core-amber",
    sweep: "bg-core-amber",
    hoverText: "group-hover:text-core-black",
  },
  "outline-dark": {
    base: "bg-core-white text-core-black",
    borderRing: "bg-core-black/35 group-hover:bg-core-amber",
    sweep: "bg-core-amber",
    hoverText: "group-hover:text-core-black",
  },
  "outline-light": {
    base: "bg-core-black/45 text-core-white backdrop-blur-sm",
    borderRing: "bg-core-white/40 group-hover:bg-core-amber",
    sweep: "bg-core-amber",
    hoverText: "group-hover:text-core-black",
  },
};

export function AngledButton({
  children,
  variant = "amber",
  className = "",
  showArrow = true,
  icon,
  to,
  href,
  external,
  onClick,
  type = "button",
  disabled = false,
  ariaLabel,
}: LinkButtonProps | ExternalButtonProps | ActionButtonProps) {
  const styles = variantClasses[variant];
  const shared = `group relative inline-flex min-h-[44px] max-w-full items-center justify-center gap-2 overflow-hidden pl-5 pr-7 py-2.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 clip-angle-btn transition-[transform,box-shadow] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[1px] hover:shadow-md active:translate-y-0 active:scale-[0.96] sm:gap-2.5 sm:pl-6 sm:pr-9 sm:py-3 sm:text-sm ${styles.base} ${className}`;

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 origin-left scale-x-0 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 ${styles.sweep}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-20 clip-angle-btn-border transition-colors duration-250 ${styles.borderRing}`}
      />
      <span
        className={`relative z-10 inline-flex min-w-0 max-w-full items-center gap-2 transition-colors duration-250 ease-out sm:gap-2.5 ${styles.hoverText}`}
      >
        {icon && <span className="inline-flex shrink-0 items-center">{icon}</span>}
        <span className="min-w-0 truncate">{children}</span>
        {showArrow && (
          <ArrowRight
            className="h-4 w-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5"
            aria-hidden="true"
          />
        )}
      </span>
    </>
  );

  if (to !== undefined) {
    return (
      <Link to={to} onClick={onClick} aria-label={ariaLabel} className={shared}>
        {inner}
      </Link>
    );
  }

  if (href !== undefined) {
    return (
      <a
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={shared}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`${shared} disabled:pointer-events-none disabled:opacity-50`}
    >
      {inner}
    </button>
  );
}
