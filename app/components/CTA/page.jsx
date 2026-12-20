'use client'
import { FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import { fadeUp, stagger, viewport } from "@/app/components/share/animations";

export default function Cta() {
  return (
    <section id="cta" className="bg-olive-green text-pure-white py-section md:py-section-lg">
        <motion.div
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="max-w-4xl mx-auto px-gutter-lg md:px-page-margin text-center flex flex-col items-center gap-gutter-lg"
        >
          <motion.span variants={fadeUp} className="font-label text-label-sm uppercase">BEGIN A CONVERSATION</motion.span>
          <motion.h2 variants={fadeUp} className="font-display text-display-lg-mobile md:text-display-lg text-balance">
            Let&apos;s Create Something Beautiful Together.
          </motion.h2>
          <motion.p variants={fadeUp} className="font-body text-body-lg max-w-xl text-pretty">
            Have a space in mind? Let&apos;s turn your vision into reality.
          </motion.p>
          <motion.div variants={fadeUp} className="pt-gutter-sm">
            <a
              href="#cta"
              className="inline-flex items-center justify-center gap-gutter-sm bg-pure-white text-charcoal px-gutter-2xl py-gutter-md rounded hover:bg-warm-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure-white transition-colors duration-state-change"
            >
              <span className="font-label text-label-xl">Explore Our Interiors</span>
              <FaArrowRight aria-hidden="true" />
            </a>
          </motion.div>
        </motion.div>
      </section>
  );
}