'use client'
import { motion } from "framer-motion";
import { FaFacebook , FaInstagram , FaTwitter } from "react-icons/fa";
const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Interiors", href: "#interiors" },
  { label: "Services", href: "#services" },
];

const interiorLinks = [
  "Living Room Designs",
  "Kitchen Designs",
  "Bedroom & TV Lounge",
  "Dining & Bathroom",
  "Office Interiors",
];

const socials = [<FaInstagram size={20}/>, <FaFacebook size={20}/>, <FaTwitter size={20}/>];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const linkClass = "font-body text-body-sm text-pure-white/85 hover:text-pure-white transition-colors";
const headingClass = "font-label text-label-sm uppercase text-pure-white/60";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-pure-white py-section-sm md:py-section">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-2xl">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl"
        >
          <motion.div variants={item} className="md:col-span-4 flex flex-col gap-gutter-md">
            <span className="font-headline text-headline-md">FORMA.</span>
            <p className="font-body text-body-sm text-pure-white/75 max-w-xs text-pretty">
              An interior architecture and spatial design studio crafting calm, timeless residential and commercial spaces.
            </p>
          </motion.div>

          <motion.div variants={item} className="md:col-span-2 flex flex-col gap-gutter-sm">
            <span className={headingClass}>Navigation</span>
            <nav aria-label="Footer Navigation" className="flex flex-col gap-gutter-xs">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} className={linkClass}>
                  {l.label}
                </a>
              ))}
            </nav>
          </motion.div>

          <motion.div variants={item} className="md:col-span-3 flex flex-col gap-gutter-sm">
            <span className={headingClass}>Interiors</span>
            <ul className="flex flex-col gap-gutter-xs">
              {interiorLinks.map((label) => (
                <li key={label}>
                  <a href="#interiors" className={linkClass}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={item} className="md:col-span-3 flex flex-col gap-gutter-sm">
            <span className={headingClass}>Studio Contact</span>
            <div className="flex flex-col gap-gutter-xs">
              <a href="mailto:studio@forma-interiors.com" className={linkClass}>
              forma-interiors.com
              </a>
              <a href="tel:+13105550194" className={`${linkClass} tabular-nums`}>
                03242097202
              </a>
            </div>
            <div className="flex items-center gap-gutter-md pt-gutter-sm">
              {socials.map((s) => (
                <a
                  key={s}
                  href="#cta"
                  className="font-label text-label-sm text-pure-white/80 hover:text-pure-white transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="border-t border-pure-white/15 pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md"
        >
          <p className="font-body text-body-sm text-pure-white/60">
            © 2026 FORMA. Architectural Studio. All rights reserved.
          </p>
          <p className="font-body text-body-sm text-pure-white/60">Bahawalpur · Lahore · Pakistan</p>
        </motion.div>
      </div>
    </footer>
  );
}