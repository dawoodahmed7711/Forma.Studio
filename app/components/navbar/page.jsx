'use client'
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaArrowRight ,  FaBars ,  FaTimes } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/About" },
  { label: "Projects", href: "/Projects" },
  { label: "Interiors", href: "/Interior" },
  { label: "Services", href: "/Services" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-state-change ease-state-change ${
        scrolled
          ? "bg-warm-ivory text-charcoal shadow-sm border-b border-outline-variant"
          : "bg-transparent text-pure-white"
      }`}
    >
      <div className="max-w-7xl mx-auto text-black px-gutter-lg md:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-headline text-headline-md tracking-tight shrink-0"
        >
          <Image
            src="/favicon.ico"
            alt=""
            width={40}
            height={40}
            unoptimized
            className="h-10 w-10 shrink-0 rounded-full object-contain"
          />
          <span>FORMA.</span>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-gutter-xl">
          {links.map((link, i) => (
  <motion.a
    key={link.href}
    href={link.href}
    initial={{ opacity: 0, y: -12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.1 * i + 0.3, duration: 0.5, ease: "easeOut" }}
    whileHover={{ y: -2 }}
    whileTap={{ scale: 0.95 }}
    className="relative text-black font-label text-label-xl
               after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0
               after:bg-current after:transition-all after:duration-300
               hover:after:w-full"
  >
    {link.label}
  </motion.a>
))}
        </nav>

        <div className="flex items-center gap-gutter-md">
          <Link
            href="/Contact"
            className="inline-flex items-center justify-center gap-gutter-sm bg-olive-green text-pure-white px-gutter-lg py-gutter-sm rounded hover:bg-olive-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-green transition-colors duration-state-change ease-state-change shrink-0"
          >
            <span className="font-label text-label-lg">Let&apos;s Talk</span>
            <FaArrowRight aria-hidden="true" />
          </Link>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-current/30 text-current"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {open ? <FaTimes/> : <FaBars/>}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="md:hidden overflow-hidden bg-warm-ivory text-charcoal border-t border-ivory-border"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-md px-gutter-lg py-gutter-lg">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className={`font-label text-label-lg py-gutter-xs ${
                    i !== links.length - 1 ? "border-b border-outline-variant" : ""
                  }`}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}