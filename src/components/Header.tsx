"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, List, X } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { business, navLinks } from "@/lib/content";
import { Logo } from "./Logo";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    // defer the initial sync so we don't setState synchronously on mount
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-steel/70 bg-white/95 py-2.5 shadow-card backdrop-blur"
          : "border-transparent bg-white py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
        <Link href="/" aria-label={`${business.name} — home`} className="shrink-0">
          <Logo className="h-8 w-auto" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`group relative text-[0.9375rem] font-medium transition-colors ${
                  active ? "text-navy" : "text-slate hover:text-navy"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-0.5 bg-red transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact"
            className="rounded-sharp border border-steel px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-mist"
          >
            Get a Quote
          </Link>
          <a
            href={business.phoneHref}
            className="flex items-center gap-2 rounded-sharp bg-red px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-dark"
          >
            <Phone weight="fill" className="size-4" />
            {business.phone}
          </a>
        </div>

        {/* Mobile trigger */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="-mr-1 p-1.5 text-navy lg:hidden"
          aria-label="Open menu"
          aria-expanded={open}
        >
          <List weight="bold" className="size-7" />
        </button>
      </div>
    </header>

      {/* Mobile drawer — rendered outside <header> so the scrolled header's
          backdrop-blur doesn't become its containing block (which would clip
          the fixed overlay to the header's height). */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className="absolute inset-0 bg-navy-deep/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.aside
              className="absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-white shadow-lift"
              initial={{ x: reduce ? 0 : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: reduce ? 0 : "100%" }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              role="dialog"
              aria-label="Menu"
            >
              <div className="flex items-center justify-between border-b border-steel px-5 py-4">
                <Logo className="h-7 w-auto" />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="p-1.5 text-navy"
                  aria-label="Close menu"
                >
                  <X weight="bold" className="size-6" />
                </button>
              </div>
              <nav className="flex flex-col px-2 py-3" aria-label="Mobile">
                {navLinks.map((link) => {
                  const active =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`border-l-2 px-4 py-3.5 text-lg font-semibold transition-colors ${
                        active
                          ? "border-red text-navy"
                          : "border-transparent text-slate hover:text-navy"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
              <div className="mt-auto space-y-3 border-t border-steel p-5">
                <a
                  href={business.phoneHref}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-sharp bg-red px-4 py-3.5 font-semibold text-white"
                >
                  <Phone weight="fill" className="size-5" />
                  {business.phone}
                </a>
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center rounded-sharp border border-steel px-4 py-3.5 font-semibold text-navy"
                >
                  Get a Quote
                </Link>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
