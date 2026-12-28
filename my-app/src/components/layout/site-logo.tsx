import Link from "next/link";

export function SiteLogo() {
  return (
    <Link
      href="/"
      className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground shadow-subtle">
        <svg aria-hidden viewBox="0 0 32 32" className="h-8 w-8 rounded-lg">
          <path
            d="M9 16.5l4.5 4.5L23 11"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="font-display text-[17px] font-bold tracking-tight">
        Taskflow
      </span>
    </Link>
  );
}
