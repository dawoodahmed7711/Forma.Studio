'use client'
import { motion } from "framer-motion";
import { fadeUp, stagger, viewport, Reveal, Eyebrow } from "@/app/components/share/animations";
import { FaStar } from "react-icons/fa";

const testimonials = [
  { quote: "FORMA. transformed our hillside home into a sanctuary of calm. Their command of natural stone and daylighting exceeded everything we imagined.", name: "Elena & Marcus Vance", project: "Modern Luxury Villa · Beverly Hills" },
  { quote: "From 3D visualizations to final millwork installation, the studio managed every detail with quiet confidence and impeccable taste.", name: "David Lin", project: "Penthouse Renovation · Tribeca" },
  { quote: "Our new headquarters feels both grounded and inspiring. Clients immediately remark on the warmth of the walnut and travertine palette.", name: "Claire Beaumont", project: "Commercial Office · San Francisco" },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-warm-ivory py-section-sm md:py-section">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-2xl">
          <Reveal className="flex flex-col gap-gutter-sm">
            <Eyebrow>CLIENT PERSPECTIVES</Eyebrow>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal text-balance">Words From Our Clients</h2>
          </Reveal>

          <motion.div
            variants={stagger(0.15)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch"
          >
            {testimonials.map((t) => (
              <motion.article
                key={t.name}
                variants={fadeUp}
                className="bg-pure-white text-charcoal p-gutter-xl rounded border border-ivory-border flex flex-col justify-between gap-gutter-lg h-full"
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center gap-gutter-xs text-bronze-accent" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined text-title-lg"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                        aria-hidden="true"
                      >
                        <FaStar/>
                      </span>
                    ))}
                  </div>
                  <p className="font-body text-body-md text-charcoal text-pretty">“{t.quote}”</p>
                </div>
                <footer className="border-t border-outline-variant pt-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-headline text-headline-sm text-charcoal">{t.name}</span>
                  <span className="font-body text-body-sm text-on-surface-variant">{t.project}</span>
                </footer>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
  );
}