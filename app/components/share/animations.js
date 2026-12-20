'use client'
import { motion } from "framer-motion";

/* ---------- Animation helpers ---------- */
export const ease = [0.22, 1, 0.36, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export const stagger = (delay = 0.12) => ({
  hidden: {},
  show: { transition: { staggerChildren: delay } },
});

export const viewport = { once: true, amount: 0.2 };

/* Wrapper that fades up when scrolled into view */
export function Reveal({ children, className = "", delay = 0, as = "div" }) {
  const Tag = motion[as];
  return (
    <Tag
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      transition={{ delay }}
      className={className}
    >
      {children}
    </Tag>
  );
}

export function Eyebrow({ children, tone = "olive", center = false }) {
  const line = tone === "dark" ? "bg-charcoal" : "bg-bronze-accent";
  const text = tone === "dark" ? "text-charcoal" : "text-olive-deep";
  return (
    <div className="flex items-center gap-gutter-sm">
      <span className={`inline-block w-8 h-px ${line}`} aria-hidden="true" />
      <span className={`font-label text-label-sm uppercase ${text}`}>{children}</span>
      {center && <span className={`inline-block w-8 h-px ${line}`} aria-hidden="true" />}
    </div>
  );
}

// Shown automatically if an image fails to load, so the page never shows a broken icon.
const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><rect width='100%' height='100%' fill='#E7E2DA'/></svg>"
  );

export const handleImgError = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = FALLBACK_IMAGE;
};