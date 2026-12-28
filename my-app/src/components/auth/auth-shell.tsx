import Link from "next/link";
import { Card } from "@/components/ui/card";

type AuthShellProps = {
  overline: string;
  title: string;
  description: string;
  children: React.ReactNode;
  footer: React.ReactNode;
};

/**
 * Contenitore comune di /login e /register.
 * Riprende le card del design system: superficie bianca, bordo subtle,
 * ombra subtle, padding 24px e radius 8px.
 */
export function AuthShell({
  overline,
  title,
  description,
  children,
  footer,
}: AuthShellProps) {
  return (
    <div className="flex flex-1 flex-col items-center px-4 py-8 sm:py-16">
      <div className="w-full max-w-md">
        <header className="mb-6 text-center sm:mb-8">
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-accent">
            {overline}
          </span>
          <h1 className="mt-3 font-display text-2xl font-bold leading-[1.2] tracking-[0.01em] text-foreground sm:mt-4 sm:text-3xl">
            {title}
          </h1>
          <p className="mt-3 text-sm leading-[1.7] text-muted sm:mt-4 sm:text-base">
            {description}
          </p>
        </header>

        <Card className="p-5 sm:p-6">{children}</Card>

        <div className="mt-5 text-center text-sm leading-[1.6] text-muted sm:mt-6">
          {footer}
        </div>

        <p className="mt-6 text-center text-xs leading-[1.4] tracking-[0.02em] text-subtle sm:mt-8">
          I tuoi dati sono separati da quelli degli altri account.{" "}
          <Link
            href="/about"
            className="font-medium text-accent hover:underline"
          >
            Scopri di più
          </Link>
        </p>
      </div>
    </div>
  );
}
