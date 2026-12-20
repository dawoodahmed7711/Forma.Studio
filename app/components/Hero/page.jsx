'use client'
import { motion } from "framer-motion";
import { fadeUp, stagger, viewport, handleImgError } from "@/app/components/share/animations";
import Link from "next/link";

const heroImage = "https://unsplash.com/photos/pyJgggne0W4/download?force=true&w=2000";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate flex min-h-screen items-center overflow-hidden bg-charcoal text-pure-white"
    >
      <img
        onError={handleImgError}
        src={heroImage}
        alt="Warm modern living room with natural materials and soft daylight"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/80 via-charcoal/55 to-charcoal/15"
        aria-hidden="true"
      />
      <motion.div
        variants={stagger(0.14)}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="mx-auto flex w-full max-w-7xl flex-col items-center px-gutter-lg pb-section pt-32 text-center md:px-page-margin md:py-section-lg"
      >
        <motion.span
          variants={fadeUp}
          className="font-label text-label-sm uppercase tracking-[0.2em] text-sand-beige"
        >
          Interior Architecture &amp; Spatial Design
        </motion.span>
        <motion.h1
          variants={fadeUp}
          className="mt-gutter-lg max-w-4xl font-display text-display-lg-mobile text-balance md:text-display-lg"
        >
          Where Vision Meets Beautiful Living.
        </motion.h1>
        <motion.p
          variants={fadeUp}
          className="mt-gutter-lg max-w-2xl font-body text-body-lg text-pure-white/85 text-pretty"
        >
          Thoughtfully composed interiors shaped by natural materials, considered detail, and the way you live.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-gutter-xl flex flex-wrap justify-center gap-gutter-md">
          <Link
            href="/Projects"
            className="inline-flex items-center justify-center rounded bg-olive-green px-gutter-xl py-gutter-md font-label text-label-lg text-pure-white transition-colors duration-state-change hover:bg-olive-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure-white"
          >
            Explore Our Work
          </Link>
          <Link
            href="/Contact"
            className="inline-flex items-center justify-center rounded border border-pure-white/70 px-gutter-xl py-gutter-md font-label text-label-lg text-pure-white transition-colors duration-state-change hover:bg-pure-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure-white"
          >
            Get a Quote
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}