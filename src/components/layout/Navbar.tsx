import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router";
import { profileData } from "../../data/profile";
import { useScrollSpy } from "../../hooks/useScrollSpy";
import { cn } from "../../lib/cn";
import { Container } from "./Container";
import { ScrollProgress } from "./ScrollProgress";

const navItems = [
  { id: "home", label: "Home", href: "#home", route: undefined },
  { id: "projects", label: "Projects", href: "#projects", route: undefined },
  { id: "about", label: "About", href: "#about", route: "/about" },
  { id: "skills", label: "Skills", href: "#skills", route: undefined },
  { id: "contact", label: "Contact", href: "#contact", route: undefined },
] as const;

const sectionIds = navItems.map((item) => item.id);

export function Navbar() {
  const { pathname, hash } = useLocation();
  const routeKey = `${pathname}${hash}`;
  const isHome = pathname === "/";
  const isAbout = pathname === "/about";
  const isCaseStudy = pathname.startsWith("/projects/");
  const activeId = useScrollSpy(sectionIds);
  const [drawerState, setDrawerState] = useState<{ routeKey: string; open: boolean }>({
    routeKey,
    open: false,
  });
  const menuOpen = drawerState.routeKey === routeKey && drawerState.open;
  const setMenuOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setDrawerState((prev) => {
      const currentOpen = prev.routeKey === routeKey && prev.open;
      return {
        routeKey,
        open: typeof next === "function" ? next(currentOpen) : next,
      };
    });
  };
  const triggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const drawer = drawerRef.current;
    const focusables = drawer?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])'
    );
    const firstFocusable = focusables?.[0];
    const lastFocusable = focusables?.[focusables.length - 1];

    firstFocusable?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setDrawerState({ routeKey, open: false });
        triggerRef.current?.focus();
        return;
      }

      if (event.key === "Tab" && focusables && focusables.length > 0) {
        if (event.shiftKey && document.activeElement === firstFocusable) {
          event.preventDefault();
          lastFocusable?.focus();
        } else if (!event.shiftKey && document.activeElement === lastFocusable) {
          event.preventDefault();
          firstFocusable?.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen, routeKey]);

  const isNavItemActive = (id: string) => {
    if (isAbout) return id === "about";
    if (isCaseStudy) return id === "projects";
    return isHome && activeId === id;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(220,228,238,0.09)] bg-[#0C0C0E]/85 backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 sm:h-[72px]">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-3 rounded-lg pr-2 transition-opacity hover:opacity-90"
            aria-label={`${profileData.name} — Back to homepage`}
          >
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[rgba(220,228,238,0.16)] bg-[#131316] font-display text-sm font-bold tracking-tight text-[#F2F4F8]"
            >
              <span className="text-[#F2F4F8]">S</span>
              <span className="text-[#DCE4EE]">D</span>
            </span>
            <span className="font-display text-sm font-semibold tracking-tight text-[#F2F4F8] sm:text-base">
              {profileData.name}
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden md:block">
            <ul className="flex items-center gap-1.5">
              {navItems.map((item) => {
                const isActive = isNavItemActive(item.id);
                const linkClass = cn(
                  "inline-flex min-h-[40px] items-center rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200",
                  isActive
                    ? "bg-[#1A1A1F] text-[#F2F4F8] ring-1 ring-[#DCE4EE]/40"
                    : "text-[#A4ACB8] hover:bg-[#131316] hover:text-[#F2F4F8]"
                );

                return (
                  <li key={item.id}>
                    {item.route ? (
                      <Link
                        to={item.route}
                        aria-current={isActive ? "page" : undefined}
                        className={linkClass}
                      >
                        {item.label}
                      </Link>
                    ) : isHome ? (
                      <a
                        href={item.href}
                        aria-current={isActive ? "location" : undefined}
                        className={linkClass}
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        to={`/${item.href}`}
                        aria-current={isActive ? "page" : undefined}
                        className={linkClass}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            ref={triggerRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[rgba(220,228,238,0.14)] bg-[#131316] text-[#F2F4F8] transition-colors hover:border-[#DCE4EE]/45 md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {menuOpen ? (
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="border-t border-[rgba(220,228,238,0.09)] bg-[#0C0C0E] px-5 py-4 md:hidden"
        >
          <nav aria-label="Mobile sections">
            <ul className="flex flex-col gap-1.5">
              {navItems.map((item) => {
                const isActive = isNavItemActive(item.id);
                const mobileClass = cn(
                  "flex min-h-[44px] items-center justify-between rounded-lg px-4 py-2.5 text-base font-medium transition-colors",
                  isActive
                    ? "bg-[#1A1A1F] text-[#F2F4F8] ring-1 ring-[#DCE4EE]/40"
                    : "text-[#A4ACB8] hover:bg-[#131316] hover:text-[#F2F4F8]"
                );

                return (
                  <li key={item.id}>
                    {item.route ? (
                      <Link
                        to={item.route}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setMenuOpen(false)}
                        className={mobileClass}
                      >
                        <span>{item.label}</span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-1.5 w-1.5 rounded-full",
                            isActive ? "bg-[#DCE4EE]" : "bg-transparent"
                          )}
                        />
                      </Link>
                    ) : isHome ? (
                      <a
                        href={item.href}
                        aria-current={isActive ? "location" : undefined}
                        onClick={() => setMenuOpen(false)}
                        className={mobileClass}
                      >
                        <span>{item.label}</span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-1.5 w-1.5 rounded-full",
                            isActive ? "bg-[#DCE4EE]" : "bg-transparent"
                          )}
                        />
                      </a>
                    ) : (
                      <Link
                        to={`/${item.href}`}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setMenuOpen(false)}
                        className={mobileClass}
                      >
                        <span>{item.label}</span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-1.5 w-1.5 rounded-full",
                            isActive ? "bg-[#DCE4EE]" : "bg-transparent"
                          )}
                        />
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      ) : null}
      <ScrollProgress />
    </header>
  );
}
