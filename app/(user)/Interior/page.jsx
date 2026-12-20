
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const categories = [
  "All Styles",
  "Modern",
  "Minimalist",
  "Luxury",
  "Contemporary",
  "Scandinavian",
  "Traditional",
];

const interiors = [
  {
    id: 1,
    title: "Modern Elegance",
    category: "Modern",
    description:
      "Clean architectural lines, sophisticated furniture and a balanced combination of neutral tones.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200",
    features: ["Clean Lines", "Modern Furniture", "Neutral Palette"],
  },
  {
    id: 2,
    title: "Minimal Living",
    category: "Minimalist",
    description:
      "A simple and peaceful interior where every element has a purpose and beauty comes from simplicity.",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200",
    features: ["Simple Forms", "Open Spaces", "Soft Colors"],
  },
  {
    id: 3,
    title: "Timeless Luxury",
    category: "Luxury",
    description:
      "Premium materials, elegant finishes and statement details that create an atmosphere of sophistication.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
    features: ["Premium Materials", "Statement Lighting", "Rich Textures"],
  },
  {
    id: 4,
    title: "Contemporary Comfort",
    category: "Contemporary",
    description:
      "A beautiful combination of modern trends, practical furniture and comfortable everyday living.",
    image:
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1200",
    features: ["Modern Details", "Functional Layout", "Warm Finishes"],
  },
  {
    id: 5,
    title: "Scandinavian Calm",
    category: "Scandinavian",
    description:
      "Natural materials, light wood and soft neutral colors inspired by Scandinavian simplicity.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200",
    features: ["Natural Wood", "Daylight", "Minimal Decor"],
  },
  {
    id: 6,
    title: "Classic Heritage",
    category: "Traditional",
    description:
      "Traditional design elements, detailed craftsmanship and timeless furniture with elegant character.",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200",
    features: ["Classic Details", "Rich Finishes", "Elegant Furniture"],
  },
  {
    id: 7,
    title: "Earthy Organic",
    category: "Contemporary",
    description:
      "A calming interior inspired by nature, featuring organic shapes, earthy tones and natural textures.",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200",
    features: ["Earthy Colors", "Organic Shapes", "Natural Textures"],
  },
  {
    id: 8,
    title: "Urban Sophistication",
    category: "Modern",
    description:
      "A bold yet balanced interior with refined contrasts, modern furniture and carefully layered lighting.",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200",
    features: ["Bold Contrasts", "Modern Lighting", "Refined Details"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function InteriorsPage() {
  const [activeCategory, setActiveCategory] = useState("All Styles");

  const filteredInteriors =
    activeCategory === "All Styles"
      ? interiors
      : interiors.filter(
          (interior) => interior.category === activeCategory
        );

  return (
    <main className="bg-warm-ivory text-charcoal overflow-hidden">

      {/* HERO SECTION */}
      <section className="px-6 md:px-16 pt-28 pb-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="max-w-5xl mx-auto text-center"
        >
          <p className="text-olive-green uppercase tracking-[0.35em] text-sm mb-6">
            Discover Your Style
          </p>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light leading-tight">
            Find Your
            <span className="block italic text-olive-green">
              Interior Style.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto mt-8 text-charcoal/65 text-base md:text-lg leading-relaxed">
            Explore different interior design styles and discover the
            atmosphere that feels right for you. From modern simplicity
            to timeless luxury, find inspiration for your next space.
          </p>
        </motion.div>
      </section>

      {/* FEATURED IMAGE */}
      <section className="px-6 md:px-16 pb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto relative h-[350px] md:h-[550px] overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800"
            alt="Elegant interior inspiration"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/10 to-transparent" />

          <div className="absolute bottom-8 left-7 md:bottom-14 md:left-14 text-white max-w-xl">
            <p className="text-sand-beige uppercase tracking-[0.3em] text-xs mb-4">
              Designed With Intention
            </p>

            <h2 className="text-3xl md:text-5xl font-light leading-tight">
              Every space has
              <span className="block italic">a style of its own.</span>
            </h2>
          </div>
        </motion.div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 md:px-16 pb-16">
        <div className="max-w-7xl mx-auto border-t border-charcoal/15 pt-8 flex flex-col md:flex-row justify-between gap-6">
          <div>
            <p className="text-olive-green uppercase tracking-[0.25em] text-xs mb-4">
              Explore Our Collection
            </p>

            <h2 className="text-3xl md:text-5xl font-light">
              Interiors We Love
            </h2>
          </div>

          <p className="text-charcoal/60 max-w-md leading-relaxed md:pt-7">
            Browse our curated collection of interior styles.
            Each design offers a different perspective on how
            your space can look and feel.
          </p>
        </div>
      </section>

      {/* CATEGORY FILTERS */}
      <section className="px-6 md:px-16 pb-12">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-3 text-xs md:text-sm uppercase tracking-wider border transition-all duration-300 ${
                activeCategory === category
                  ? "bg-olive-green text-white border-olive-green"
                  : "border-charcoal/20 text-charcoal/65 hover:border-olive-green hover:text-olive-green"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* INTERIOR GALLERY */}
      <section className="px-6 md:px-16 pb-28">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14">

          <AnimatePresence mode="popLayout">
            {filteredInteriors.map((interior) => (
              <motion.article
                key={interior.id}
                layout
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.4 }}
                className="group"
              >
                {/* IMAGE */}
                <div className="relative aspect-[4/3] overflow-hidden bg-sand-beige">
                  <img
                    src={interior.image}
                    alt={interior.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-all duration-500" />

                  <span className="absolute top-5 left-5 bg-warm-ivory text-charcoal px-4 py-2 text-xs uppercase tracking-wider">
                    {interior.category}
                  </span>
                </div>

                {/* DETAILS */}
                <div className="pt-6">
                  <h3 className="text-2xl md:text-3xl font-light group-hover:text-olive-green transition-colors">
                    {interior.title}
                  </h3>

                  <p className="text-charcoal/60 text-sm leading-relaxed mt-4 max-w-xl">
                    {interior.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-5">
                    {interior.features.map((feature) => (
                      <span
                        key={feature}
                        className="border border-charcoal/15 px-3 py-2 text-xs text-charcoal/65"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/contact?style=${encodeURIComponent(interior.title)}`}
                    className="inline-flex items-center gap-3 mt-7 text-xs uppercase tracking-[0.18em] hover:text-olive-green transition-colors"
                  >
                    Choose This Style
                    <span className="text-lg">→</span>
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>

        </div>
      </section>

      {/* STYLE GUIDANCE */}
      <section className="bg-sand-beige/30 px-6 md:px-16 py-24">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-olive-green uppercase tracking-[0.3em] text-xs mb-5">
            Not Sure Where To Start?
          </p>

          <h2 className="text-4xl md:text-6xl font-light leading-tight">
            Let's discover a style
            <span className="block italic text-olive-green">
              that feels like you.
            </span>
          </h2>

          <p className="max-w-2xl mx-auto mt-7 text-charcoal/60 leading-relaxed">
            Share your ideas, lifestyle and preferences with us.
            We'll help you explore the right design direction for your space.
          </p>

          <Link
            href="/Contact"
            className="inline-block mt-10 bg-olive-green text-white px-9 py-4 text-sm uppercase tracking-[0.2em] hover:bg-charcoal transition-all duration-300"
          >
            Discuss Your Ideas →
          </Link>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-charcoal text-warm-ivory px-6 py-24 md:py-32 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-3xl mx-auto"
        >
          <p className="text-sand-beige uppercase tracking-[0.3em] text-xs mb-6">
            Your Vision, Our Design
          </p>

          <h2 className="text-4xl md:text-6xl font-light leading-tight">
            Let's create a space
            <span className="block italic text-sand-beige">
              you'll love coming home to.
            </span>
          </h2>

          <Link
            href="/Contact"
            className="inline-block mt-10 border border-sand-beige px-9 py-4 text-sm uppercase tracking-[0.2em] hover:bg-sand-beige hover:text-charcoal transition-all duration-300"
          >
            Start Your Project →
          </Link>
        </motion.div>
      </section>

    </main>
  );
}
