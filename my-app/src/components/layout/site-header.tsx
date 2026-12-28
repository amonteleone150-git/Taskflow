"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { SiteLogo } from "@/components/layout/site-logo";
import { HeaderNavLink } from "@/components/layout/header-nav-link";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LogoutButton } from "@/components/auth/logout-button";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { authClient } from "@/lib/auth-client";

const links = [
  { href: "/", label: "Home" },
  { href: "/tasks", label: "Attività" },
  { href: "/calendar", label: "Calendario" },
  { href: "/about", label: "Info" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const navLinks = user
    ? [
        ...links.slice(0, 3),
        { href: "/dashboard", label: "Dashboard" },
        ...links.slice(3),
      ]
    : [...links];

  // Chiude il menu mobile al cambio pagina.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!menuOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-20 border-b border-border-subtle bg-background/85 backdrop-blur-md">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <div className="flex items-center justify-between gap-3 py-2 sm:py-3">
          <div className="shrink-0">
            <SiteLogo />
          </div>

          <nav
            aria-label="Navigazione principale"
            className="hidden items-center gap-1 sm:flex"
          >
            {navLinks.map((link) => (
              <HeaderNavLink
                key={link.href}
                href={link.href}
                label={link.label}
                active={isActive(link.href)}
              />
            ))}
          </nav>

          <div className="flex items-center gap-0.5 sm:gap-1 sm:border-l sm:border-border-subtle sm:pl-2">
            {!isPending && !user ? (
              <div className="hidden sm:block">
                <HeaderNavLink
                  href="/login"
                  label="Accedi"
                  active={
                    pathname.startsWith("/login") ||
                    pathname.startsWith("/register")
                  }
                />
              </div>
            ) : null}

            {!isPending && user ? (
              <div className="hidden sm:block">
                <LogoutButton />
              </div>
            ) : null}

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-muted-strong transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:hidden"
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div
            id="mobile-nav"
            className="animate-rise border-t border-border-subtle pb-3 pt-2 sm:hidden"
          >
            <nav aria-label="Navigazione mobile" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <HeaderNavLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  active={isActive(link.href)}
                  onClick={closeMenu}
                  className="w-full"
                />
              ))}
            </nav>

            {!isPending && !user ? (
              <div className="mt-2 border-t border-border-subtle pt-2">
                <HeaderNavLink
                  href="/login"
                  label="Accedi"
                  active={
                    pathname.startsWith("/login") ||
                    pathname.startsWith("/register")
                  }
                  onClick={closeMenu}
                  className="w-full"
                />
              </div>
            ) : null}

            {!isPending && user ? (
              <div className="mt-2 border-t border-border-subtle pt-2">
                <LogoutButton className="w-full" />
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </header>
  );
}
