import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { NAV, SITE, type NavItem } from "../../content/site";
import { cn } from "../../lib/utils";
import { AppLink } from "../ui/app-link";
import { LinkButton } from "../ui/link-button";
import { useFocusTrap } from "./use-focus-trap";

function Logo({ className }: { className?: string }) {
  return (
    <AppLink to="/" aria-label={`${SITE.name}, home`} className={cn("block shrink-0", className)}>
      <img src="/logo.svg" alt="" width={160} height={47} className="h-9 w-auto" />
    </AppLink>
  );
}

function isCurrent(item: NavItem, pathname: string): boolean {
  return item.matchPrefix ? pathname.startsWith(item.matchPrefix) : pathname === item.to;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    close();
  }, [pathname, close]);

  useFocusTrap(open, panelRef, triggerRef, close);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex h-[72px] w-full max-w-[1200px] items-center justify-between gap-6 px-6 md:px-10">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {NAV.map((item) => {
            const current = isCurrent(item, pathname);
            return (
              <AppLink
                key={item.label}
                to={item.to}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "relative py-2 text-[0.9375rem] font-medium transition-colors hover:text-brand",
                  current ? "text-ink" : "text-slate",
                )}
              >
                {item.label}
                {current && <span aria-hidden="true" className="absolute inset-x-0 -bottom-px h-0.5 bg-brand" />}
              </AppLink>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <LinkButton to="/#products" size="sm">
            Explore our products
          </LinkButton>
        </div>

        <button
          ref={triggerRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(true)}
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-[var(--radius-control)] text-ink hover:bg-mist lg:hidden"
        >
          <Menu className="size-6" aria-hidden="true" />
          <span className="sr-only">Open menu</span>
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Main menu"
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-paper"
        >
          <div className="mx-auto flex h-[72px] w-full max-w-[1200px] shrink-0 items-center justify-between px-6">
            <Logo />
            <button
              type="button"
              onClick={close}
              className="-mr-2 inline-flex size-11 items-center justify-center rounded-[var(--radius-control)] text-ink hover:bg-mist"
            >
              <X className="size-6" aria-hidden="true" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>

          <nav aria-label="Mobile" className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col px-6 pb-10 pt-6">
            <ul className="flex flex-col">
              {NAV.map((item) => (
                <li key={item.label} className="border-b border-line">
                  <AppLink
                    to={item.to}
                    onClick={close}
                    aria-current={isCurrent(item, pathname) ? "page" : undefined}
                    className="block py-5 font-display text-3xl font-semibold tracking-tight"
                  >
                    {item.label}
                  </AppLink>
                </li>
              ))}
            </ul>
            <LinkButton to="/#products" className="mt-8 w-full" >
              Explore our products
            </LinkButton>
            <div className="mt-auto pt-10 text-sm text-slate">
              <p>{SITE.location}</p>
              <a href={`mailto:${SITE.email}`} className="mt-1 block hover:text-brand">
                {SITE.email}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
