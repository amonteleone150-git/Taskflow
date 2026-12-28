"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { buttonClass } from "@/components/ui/button";
import { cardSurface } from "@/components/ui/card";

export function CTA() {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  return (
    <section className={`${cardSurface} rounded-2xl p-8 text-center`}>
      <h2 className="mb-2 font-display text-2xl font-bold tracking-[0.01em] text-foreground">
        {user ? "Riprendi da dove avevi lasciato" : "Pronto a iniziare?"}
      </h2>
      <p className="mb-6 text-base leading-[1.7] text-muted">
        {user
          ? "Apri la dashboard o torna alle tue attività."
          : "Crea il tuo account e aggiungi la tua prima cosa da fare."}
      </p>
      <Link
        href={user ? "/dashboard" : "/register"}
        className={buttonClass({ size: "sm" })}
      >
        {user ? "Vai alla dashboard" : "Crea il tuo account"}
      </Link>
    </section>
  );
}
