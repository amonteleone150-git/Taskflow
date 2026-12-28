"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";

export function Hero() {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  return (
    <section className="space-y-5 text-center sm:space-y-6">
      <Badge className="max-w-full justify-center whitespace-normal text-center text-[10px] leading-[1.5] sm:text-[11px]">
        <CheckIcon />
        Taskflow — Organizza la tua giornata
      </Badge>

      <h1 className="font-display text-[32px] font-extrabold leading-[1.15] tracking-[0.02em] text-foreground sm:text-[40px]">
        Gestisci le attività
        <br />
        <span className="text-accent">senza complicazioni</span>
      </h1>

      <p className="mx-auto max-w-xl text-base leading-[1.7] text-muted sm:text-lg">
        {user
          ? `Ciao ${user.name}, riprendi da dove avevi lasciato: attività, priorità e calendario in un unico spazio.`
          : "Una app leggera per task con priorità, filtri, tema chiaro/scuro e salvataggio automatico. Crea il tuo account e ritrova il tuo spazio personale."}
      </p>

      <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
        {user ? (
          <>
            <Link
              href="/dashboard"
              className={buttonClass({
                size: "lg",
                className: "group w-full max-w-xs sm:w-auto",
              })}
            >
              Vai alla dashboard
              <ArrowRightIcon className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/tasks"
              className={buttonClass({
                variant: "secondary",
                size: "lg",
                className: "w-full max-w-xs sm:w-auto",
              })}
            >
              Apri le attività
            </Link>
          </>
        ) : (
          <>
            <Link
              href="/register"
              className={buttonClass({
                size: "lg",
                className: "group w-full max-w-xs sm:w-auto",
              })}
            >
              Crea un account
              <ArrowRightIcon className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/login"
              className={buttonClass({
                variant: "secondary",
                size: "lg",
                className: "w-full max-w-xs sm:w-auto",
              })}
            >
              Accedi
            </Link>
          </>
        )}
      </div>
    </section>
  );
}
