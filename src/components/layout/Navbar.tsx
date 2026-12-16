"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { COMPANY } from "@/data/company";
import { MAIN_NAV } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { CgrLogoMark } from "./CgrLogoMark";

export function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-[rgba(218,228,245,0.12)] bg-[#050A14]/82 backdrop-blur-xl shadow-[0_8px_32px_rgba(2,6,16,0.45)]"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-5 md:h-[72px] md:px-10">
        {/* Brand Identity — Borderless floating at top */}
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DF8448] sm:gap-3"
          aria-label={`${COMPANY.name} Home`}
        >
          <CgrLogoMark
            tone="dark"
            size="md"
            className="shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-display text-[13px] font-bold tracking-[0.12em] text-[#F2F4F8] sm:text-sm sm:tracking-[0.14em]">
              CGR MINERALS
            </span>
            <span className="truncate font-mono text-[9px] uppercase tracking-[0.14em] text-[#9CA9BE] sm:text-[10px] sm:tracking-[0.16em]">
              Industrial Sericite
            </span>
          </div>
        </Link>

        {/* Desktop Navigation — Floating text links with no borders */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 lg:flex"
        >
          {MAIN_NAV.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-3.5 py-2 text-[13px] font-medium tracking-[0.02em] transition-colors duration-200",
                  isActive
                    ? "text-[#E68A50]"
                    : "text-[#E2E8F0]/85 hover:text-[#F2F4F8]"
                )}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 bottom-0.5 h-[1.5px] bg-[#E07E43]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions — Instant mobile Quote shortcut + desktop Quote CTA */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <Link
            href="/quote"
            className={cn(
              "inline-flex min-h-[36px] items-center gap-1 rounded-sm text-[11px] font-semibold uppercase tracking-[0.1em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DF8448] sm:min-h-[40px] sm:gap-1.5 sm:text-xs sm:tracking-[0.12em]",
              scrolled
                ? "bg-[#DF8448] px-3 py-1.5 text-[#050A14] shadow-[0_0_20px_rgba(223,132,72,0.32)] hover:bg-[#EA8E54] sm:px-4 sm:py-2"
                : "px-2 py-1.5 text-[#E88C52] drop-shadow-[0_2px_10px_rgba(223,132,72,0.35)] hover:text-[#F5AE7C] sm:px-2.5 sm:py-2"
            )}
          >
            <span className="sm:hidden">Quote</span>
            <span className="hidden sm:inline">Request Quote</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() =>
              setOpenPath((prev) => (prev === pathname ? null : pathname))
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-[#F2F4F8] transition-colors active:scale-95 hover:text-[#F5AE7C] lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-[rgba(218,228,245,0.12)] bg-[#071124]/96 px-5 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-4 backdrop-blur-xl lg:hidden"
            data-lenis-prevent
          >
            <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9CA9BE]">
              {COMPANY.region} • {COMPANY.reservesDisplay}
            </div>
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col divide-y divide-[rgba(218,228,245,0.1)]"
            >
              {MAIN_NAV.map((item, idx) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(`${item.href}/`));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex min-h-[48px] items-center justify-between py-3 text-base font-medium active:opacity-80",
                      isActive ? "text-[#DF8448]" : "text-[#F2F4F8]"
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#6C7A91]">
                      0{idx + 1}
                    </span>
                  </Link>
                );
              })}
            </nav>
            <div className="mt-5 grid gap-2.5">
              <Link
                href="/quote"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#DF8448] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#050A14] transition-colors active:bg-[#EA8E54]"
              >
                <span>Request Bulk Quote (RFQ)</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={COMPANY.phones[0].href}
                  className="flex min-h-[44px] items-center justify-center rounded-sm border border-[rgba(218,228,245,0.16)] bg-[#0B1426] px-3 py-2.5 font-mono text-[11px] text-[#F2F4F8] active:border-[#DF8448]"
                >
                  Call Sales Desk
                </a>
                <a
                  href={COMPANY.phones[0].whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-center rounded-sm border border-[rgba(74,222,128,0.28)] bg-[#0B1426] px-3 py-2.5 font-mono text-[11px] text-[#4ADE80] active:border-[#4ADE80]"
                >
                  WhatsApp Direct
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
