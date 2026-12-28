"use client";

import { Button } from "@/components/ui/button";
import { cardSurface } from "@/components/ui/card";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-12 sm:py-16">
      <div className={`${cardSurface} w-full max-w-md p-6 text-center sm:p-8`}>
        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-error">
          Errore
        </span>
        <h1 className="mt-3 font-display text-2xl font-bold tracking-[0.01em] text-foreground">
          Qualcosa è andato storto
        </h1>
        <p className="mt-3 text-sm leading-[1.6] text-muted">
          Si è verificato un errore imprevisto. Puoi riprovare subito.
        </p>
        <div className="mt-6 flex justify-center">
          <Button type="button" size="responsive" onClick={reset}>
            Riprova
          </Button>
        </div>
      </div>
    </div>
  );
}
