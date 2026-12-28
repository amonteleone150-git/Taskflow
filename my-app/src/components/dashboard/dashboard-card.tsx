import Link from "next/link";
import { cardSurface } from "@/components/ui/card";

type DashboardCardProps = {
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  icon: React.ReactNode;
};

export function DashboardCard({
  title,
  description,
  href,
  linkLabel,
  icon,
}: DashboardCardProps) {
  return (
    <article
      className={`${cardSurface} group flex flex-col p-5 transition-shadow sm:p-6 sm:hover:shadow-medium`}
    >
      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-accent sm:mb-4 sm:h-11 sm:w-11">
        {icon}
      </div>
      <h2 className="mb-2 font-display text-xl font-semibold leading-[1.3] tracking-[0.01em] text-foreground sm:text-[22px]">
        {title}
      </h2>
      <p className="mb-5 flex-1 text-sm leading-[1.6] text-muted sm:mb-6">
        {description}
      </p>
      <Link
        href={href}
        className="inline-flex min-h-10 items-center gap-2 self-start text-sm font-semibold text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:min-h-0"
      >
        {linkLabel}
        <span
          aria-hidden
          className="transition-transform group-hover:translate-x-0.5"
        >
          →
        </span>
      </Link>
    </article>
  );
}
