import { LogoutButton } from "@/components/auth/logout-button";
import { cardSurface } from "@/components/ui/card";

type AccountCardProps = {
  user: {
    name: string;
    email: string;
  };
};

export function AccountCard({ user }: AccountCardProps) {
  const initial = user.name.trim().charAt(0).toUpperCase() || "?";

  return (
    <section className={`${cardSurface} p-5 sm:p-6`}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="flex items-center gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary-soft font-display text-lg font-bold text-accent">
            {initial}
          </span>
          <div className="min-w-0">
            <p className="truncate font-display text-lg font-semibold tracking-[0.01em] text-foreground">
              {user.name}
            </p>
            <p className="truncate text-sm leading-[1.6] text-muted">
              {user.email}
            </p>
          </div>
        </div>

        <LogoutButton
          variant="secondary"
          size="md"
          label="Esci dall'account"
          className="w-full sm:w-auto"
        />
      </div>

      <p className="mt-6 border-t border-border-subtle pt-4 text-xs leading-[1.5] tracking-[0.01em] text-subtle">
        Le attività e gli eventi sono salvati nel browser di questo dispositivo
        e associati al tuo account. Non sono visibili agli altri utenti che
        accedono da questo browser.
      </p>
    </section>
  );
}
