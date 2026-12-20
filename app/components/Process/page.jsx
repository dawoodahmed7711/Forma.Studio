'use client'
import { motion } from "framer-motion";
import { fadeUp, stagger, viewport, Reveal, Eyebrow } from "@/app/components/share/animations";

const processSteps = [
  { step: "01", icon: "forum", title: "Consultation", text: "In-depth discovery of your architectural site, lifestyle priorities, timeline, and investment goals." },
  { step: "02", icon: "design_services", title: "Concept & Planning", text: "Spatial layouts, architectural mood boards, material palettes, and 3D lighting visualizations." },
  { step: "03", icon: "engineering", title: "Design & Execution", text: "Detailed technical drawings, custom millwork fabrication, and close coordination with master builders." },
  { step: "04", icon: "verified", title: "Final Delivery", text: "White-glove furniture installation, art placement, and architectural styling ready for effortless living." },
];

export default function Process() {
  return (
    <section id="process" className="bg-pure-white py-section-sm md:py-section border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-2xl">
          <Reveal className="flex flex-col gap-gutter-sm max-w-2xl">
            <Eyebrow>HOW WE WORK</Eyebrow>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal text-balance">From Concept to Creation</h2>
          </Reveal>

          <motion.div
            variants={stagger(0.15)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="grid grid-cols-1 md:grid-cols-4 gap-gutter-xl"
          >
            {processSteps.map((p, i) => (
              <motion.div key={p.step} variants={fadeUp} className="flex flex-col gap-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-ivory-border bg-warm-ivory font-mono text-mono-sm text-charcoal tabular-nums">
                    {p.step}
                  </span>
                  {i !== processSteps.length - 1 && <span className="hidden md:block flex-1 h-px bg-ivory-border" aria-hidden="true" />}
                </div>
                <div className="flex items-center gap-gutter-sm text-olive-green">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">{p.icon}</span>
                  <h3 className="font-headline text-headline-sm text-charcoal">{p.title}</h3>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">{p.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
  );
}