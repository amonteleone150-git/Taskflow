import Link from "next/link";

type HeaderNavLinkProps = {
  href: string;
  label: string;
  active: boolean;
  onClick?: () => void;
  className?: string;
};

export function HeaderNavLink({
  href,
  label,
  active,
  onClick,
  className = "",
}: HeaderNavLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`inline-flex min-h-10 shrink-0 items-center whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:min-h-0 ${
        active
          ? "bg-primary-soft text-accent"
          : "text-muted-strong hover:bg-surface-muted hover:text-foreground"
      } ${className}`.trim()}
    >
      {label}
    </Link>
  );
}
