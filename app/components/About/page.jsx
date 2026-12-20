'use client'
import { motion } from "framer-motion";
import { ease, fadeUp, stagger, viewport, Eyebrow, handleImgError } from "@/app/components/share/animations";

const aboutImage = "https://unsplash.com/photos/86cqJsOSq3k/download?force=true&w=1200";

export default function About() {
  return (
    <section id="about" className="bg-warm-ivory py-section-sm md:py-section lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-center">
          <motion.div
            initial={{ opacity: 0, x: -48 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ duration: 0.8, ease }}
            className="lg:col-span-6 overflow-hidden rounded"
          >
            <img onError={handleImgError}
              src={aboutImage}
              alt="Sunlit FORMA. architectural interior featuring sculpted travertine plinth and warm oak millwork"
              className="w-full aspect-[4/5] object-cover"
            />
          </motion.div>

          <motion.div
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="lg:col-span-6 flex flex-col items-start gap-gutter-lg lg:pl-gutter-xl"
          >
            <motion.div variants={fadeUp}>
              <Eyebrow>WHO WE ARE</Eyebrow>
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-display text-display-lg-mobile md:text-display-lg text-charcoal text-balance">
              Designing Spaces That Inspire.
            </motion.h2>
            <motion.p variants={fadeUp} className="font-body text-body-lg text-charcoal max-w-prose text-pretty">
              FORMA. is an independent interior architecture and spatial design studio dedicated to crafting timeless residential and commercial environments.
            </motion.p>
            <motion.p variants={fadeUp} className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
              Our philosophy pairs architectural restraint with tactile warmth—honoring natural daylight, honest stone and timber, and bespoke proportions that age with quiet grace. Every line is drawn around how you inhabit a room.
            </motion.p>
            <motion.div variants={fadeUp} className="pt-gutter-sm">
              <a
                href="#process"
                className="inline-flex items-center justify-center bg-transparent text-charcoal border border-charcoal px-gutter-xl py-gutter-md rounded hover:bg-charcoal hover:text-pure-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal transition-colors duration-state-change"
              >
                <span className="font-label text-label-lg">Discover Our Story</span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
  );
}