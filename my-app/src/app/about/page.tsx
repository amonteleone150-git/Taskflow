import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { cardSurface } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="flex flex-1 flex-col items-center px-4 py-8 sm:py-10">
      <div className="w-full max-w-3xl space-y-6 sm:space-y-8">
        <header className="text-center">
          <h1 className="mb-3 font-display text-2xl font-bold tracking-[0.01em] text-foreground sm:mb-4 sm:text-3xl">
            Info
          </h1>
          <p className="text-base leading-[1.7] text-muted sm:text-lg">
            Taskflow è una piccola applicazione per la gestione delle attività
            quotidiane, costruita per imparare Next.js, React e Tailwind CSS.
          </p>
        </header>

        <section className={`${cardSurface} p-5 sm:p-6`}>
          <h2 className="mb-4 font-display text-xl font-semibold tracking-[0.01em] text-foreground sm:text-[22px]">
            Caratteristiche
          </h2>
          <ul className="space-y-3 text-sm leading-[1.7] text-muted sm:text-[15px]">
            <FeatureItem>Aggiunta attività con priorità (bassa, media, alta)</FeatureItem>
            <FeatureItem>Filtro per stato: tutte, da fare, completate</FeatureItem>
            <FeatureItem>Modifica inline con doppio click</FeatureItem>
            <FeatureItem>Calendario integrato</FeatureItem>
            <FeatureItem>Persistenza nel localStorage, separata per account</FeatureItem>
            <FeatureItem>Registrazione, accesso e sessione protetta</FeatureItem>
            <FeatureItem>Tema chiaro/scuro con preferenza salvata</FeatureItem>
            <FeatureItem>Barra di progresso e statistiche</FeatureItem>
          </ul>
        </section>

        <section className={`${cardSurface} p-5 sm:p-6`}>
          <h2 className="mb-4 font-display text-xl font-semibold tracking-[0.01em] text-foreground sm:text-[22px]">
            Tecnologie
          </h2>
          <ul className="space-y-2.5 text-sm leading-[1.7] text-muted sm:text-[15px]">
            <li>
              <strong className="font-medium text-foreground">Next.js 16</strong>{" "}
              — App Router, Server Components
            </li>
            <li>
              <strong className="font-medium text-foreground">React 19</strong> —
              Client Components con hook moderni
            </li>
            <li>
              <strong className="font-medium text-foreground">Tailwind CSS v4</strong>{" "}
              — Styling utility-first
            </li>
            <li>
              <strong className="font-medium text-foreground">TypeScript</strong> —
              Tipizzazione statica
            </li>
            <li>
              <strong className="font-medium text-foreground">Prisma 7 + Neon</strong>{" "}
              — PostgreSQL e sessioni persistenti
            </li>
            <li>
              <strong className="font-medium text-foreground">Better Auth</strong> —
              Autenticazione email/password
            </li>
          </ul>
        </section>

        <section className={`${cardSurface} p-5 text-center sm:p-6`}>
          <p className="text-sm leading-[1.7] text-muted sm:text-[15px]">
            Progetto didattico per esplorare le basi dello sviluppo full-stack
            moderno.
          </p>
          <div className="mt-4">
            <Link
              href="/tasks"
              className={buttonClass({ size: "responsive" })}
            >
              Vai alle attività →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

function FeatureItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-[4px] bg-primary-soft text-accent">
        <svg
          aria-hidden
          viewBox="0 0 12 12"
          fill="none"
          className="h-2.5 w-2.5"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2.5 6.5 5 9l4.5-5.5" />
        </svg>
      </span>
      <span>{children}</span>
    </li>
  );
}