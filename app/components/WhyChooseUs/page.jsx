'use client'
import { motion } from "framer-motion";
import { fadeUp, stagger, viewport, Reveal, Eyebrow } from "@/app/components/share/animations";

const standards = [
  { title: "Creative Design Approach", text: "Original spatial concepts tailored to the architecture of each site rather than repeatable formulas." },
  { title: "Attention to Detail", text: "Shadow gaps, joinery tolerances, and lighting warmth calibrated down to the millimeter." },
  { title: "Premium Material Selection", text: "Responsibly sourced European oak, honed limestone, unlacquered bronze, and natural Belgian linens." },
  { title: "Client-Focused Solutions", text: "Transparent budgets, dedicated project direction, and calm communication from day one." },
];

const stats = [
  { value: "142+", label: "Projects Completed" },
  { value: "98%", label: "Happy Clients" },
  { value: "14", label: "Years of Experience" },
  { value: "7", label: "Design Categories" },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-sand-beige py-section-sm md:py-section">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
            <Reveal className="lg:col-span-5 flex flex-col gap-gutter-md">
              <Eyebrow tone="dark">THE FORMA. STANDARD</Eyebrow>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal text-balance">Crafted With Purpose &amp; Precision.</h2>
              <p className="font-body text-body-md text-charcoal text-pretty">
                We treat every commission as a singular architectural work—unhurried, deeply researched, and built to endure.
              </p>
            </Reveal>

            <motion.div
              variants={stagger(0.1)}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg"
            >
              {standards.map((s) => (
                <motion.div key={s.title} variants={fadeUp} className="bg-warm-ivory p-gutter-xl rounded flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-headline-sm text-charcoal">{s.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">{s.text}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="grid grid-cols-2 md:grid-cols-4 gap-gutter-xl border-t border-charcoal/20 pt-gutter-2xl"
          >
            {stats.map((s) => (
              <motion.div key={s.label} variants={fadeUp} className="flex flex-col gap-gutter-xs">
                <span className="font-display text-display-lg-mobile md:text-display-lg text-charcoal tabular-nums">{s.value}</span>
                <span className="font-label text-label-sm uppercase text-charcoal">{s.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
  );
}