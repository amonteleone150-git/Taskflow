import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { cardSurface } from "@/components/ui/card";

export const metadata = {
  title: "Pagina non trovata",
};

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-12 sm:py-16">
      <div className={`${cardSurface} w-full max-w-md p-6 text-center sm:p-8`}>
        <span className="font-mono text-sm font-medium text-accent">404</span>
        <h1 className="mt-3 font-display text-2xl font-bold tracking-[0.01em] text-foreground">
          Pagina non trovata
        </h1>
        <p className="mt-3 text-sm leading-[1.6] text-muted">
          La pagina che stai cercando non esiste o è stata spostata.
        </p>
        <div className="mt-6 flex justify-center">
          <Link href="/" className={buttonClass({ size: "responsive" })}>
            Torna alla home
          </Link>
        </div>
      </div>
    </div>
  );
}
