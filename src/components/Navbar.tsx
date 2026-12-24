import React, { useEffect, useState } from "react";
import { HERO, LINKS, NAV_ITEMS } from "../data/portfolio";
import { IconArrowUpRight, IconMenu, IconX } from "./Icons";

export const Navbar: React.FC = () => {
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;
    const updateScroll = () => {
      rafId = null;
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(updateScroll);
    };
    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-void border-b border-rule">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-volt focus:text-volt-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
      >
        Skip to content
      </a>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-ink hover:text-volt transition-colors shrink-0"
        >
          <img
            src="/logo.png"
            alt=""
            className="h-7 w-7 object-contain object-right invert"
          />
          <span className="font-mono text-sm font-medium tracking-tight">
            {HERO.shortName}
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`px-3 py-1.5 font-mono text-xs transition-colors border ${
                  isActive
                    ? "text-volt border-volt/50 bg-surface-active"
                    : "text-muted border-transparent hover:text-ink"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={LINKS.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-volt text-volt-ink hover:bg-volt-hover px-3.5 py-1.5 font-mono text-xs font-medium transition-colors"
          >
            Resume
            <IconArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            className="md:hidden p-2 -mr-2 text-ink hover:text-volt transition-colors"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <IconX /> : <IconMenu />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-rule bg-void px-5 py-3"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-3 py-2 font-mono text-sm border transition-colors ${
                      isActive
                        ? "text-volt border-volt/50 bg-surface-active"
                        : "text-ink-secondary border-transparent hover:text-ink hover:border-rule"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
      {/* Scroll progress hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-cobalt origin-left will-change-transform"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
    </header>
  );
};
