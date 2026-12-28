"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { buttonClass } from "@/components/ui/button";
import { cardSurface } from "@/components/ui/card";

export function CTA() {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  return (
    <section className={`${cardSurface} rounded-2xl p-6 text-center sm:p-8`}>
      <h2 className="mb-2 font-display text-xl font-bold tracking-[0.01em] text-foreground sm:text-2xl">
        {user ? "Riprendi da dove avevi lasciato" : "Pronto a iniziare?"}
      </h2>
      <p className="mb-5 text-sm leading-[1.7] text-muted sm:mb-6 sm:text-base">
        {user
          ? "Apri la dashboard o torna alle tue attività."
          : "Crea il tuo account e aggiungi la tua prima cosa da fare."}
      </p>
      <Link
        href={user ? "/dashboard" : "/register"}
        className={buttonClass({ size: "responsive" })}
      >
        {user ? "Vai alla dashboard" : "Crea il tuo account"}
      </Link>
    </section>
  );
}