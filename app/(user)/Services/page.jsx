
"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const services = [
  {
    id: 1,
    number: "01",
    title: "Residential Interior Design",
    category: "Residential",
    description:
      "We transform houses into thoughtfully designed homes that reflect your personality, lifestyle and everyday needs.",
    features: [
      "Complete home interiors",
      "Furniture and material selection",
      "Lighting design",
      "Color and texture planning",
    ],
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200",
  },
  {
    id: 2,
    number: "02",
    title: "Commercial Interior Design",
    category: "Commercial",
    description:
      "We create inspiring commercial environments that combine functionality, brand identity and sophisticated design.",
    features: [
      "Office interior design",
      "Retail and showroom spaces",
      "Reception and waiting areas",
      "Workspace planning",
    ],
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
  },
  {
    id: 3,
    number: "03",
    title: "Living Room Design",
    category: "Interior Spaces",
    description:
      "Create a welcoming living space with balanced furniture, beautiful textures and carefully planned lighting.",
    features: [
      "Furniture arrangement",
      "Feature walls",
      "Lighting concepts",
      "Decor and styling",
    ],
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
  },
  {
    id: 4,
    number: "04",
    title: "Bedroom Design",
    category: "Interior Spaces",
    description:
      "We design relaxing personal spaces where comfort meets elegance through thoughtful details and timeless materials.",
    features: [
      "Bedroom layouts",
      "Wardrobe design",
      "Headboard and wall design",
      "Ambient lighting",
    ],
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200",
  },
  {
    id: 5,
    number: "05",
    title: "Kitchen Design",
    category: "Interior Spaces",
    description:
      "Beautiful and practical kitchens designed around your daily routine, storage requirements and personal style.",
    features: [
      "Kitchen layouts",
      "Cabinet and storage planning",
      "Countertop selection",
      "Finishes and fittings",
    ],
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
  },
  {
    id: 6,
    number: "06",
    title: "Space Planning",
    category: "Design Solutions",
    description:
      "Make the most of every corner with intelligent layouts that improve movement, functionality and visual balance.",
    features: [
      "Space utilization",
      "2D floor planning",
      "Furniture layouts",
      "Functional zoning",
    ],
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200",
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

export default function ServicesPage() {
  return (
    <main className="bg-warm-ivory text-charcoal overflow-hidden">

      {/* HERO SECTION */}
      <section className="px-6 md:px-16 pt-28 pb-24">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="max-w-5xl mx-auto text-center"
        >
          <p className="text-olive-green uppercase tracking-[0.35em] text-sm mb-6">
            What We Do
          </p>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light leading-tight">
            Designed Around
            <span className="block italic text-olive-green">
              Your Lifestyle.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto mt-8 text-charcoal/65 text-base md:text-lg leading-relaxed">
            From complete home transformations to carefully designed
            individual spaces, we bring creativity, functionality and
            timeless elegance into every project.
          </p>
        </motion.div>
      </section>

      {/* INTRO SECTION */}
      <section className="px-6 md:px-16 pb-20">
        <div className="max-w-7xl mx-auto border-t border-charcoal/15 pt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <p className="text-olive-green uppercase tracking-[0.25em] text-xs mb-4">
              Our Expertise
            </p>

            <h2 className="text-3xl md:text-5xl font-light leading-tight">
              Thoughtful design.
              <span className="block italic text-olive-green">
                Meaningful spaces.
              </span>
            </h2>
          </div>

          <p className="text-charcoal/60 leading-relaxed max-w-lg md:ml-auto md:pt-8">
            Every space has a purpose and every client has a vision.
            Our services are designed to bring those two things together
            through careful planning, creative ideas and attention to detail.
          </p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="px-6 md:px-16 pb-28">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">

          {services.map((service, index) => (
            <motion.article
              key={service.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              transition={{ delay: (index % 3) * 0.1 }}
              className="group"
            >
              {/* IMAGE */}
              <div className="relative overflow-hidden aspect-[4/3] bg-sand-beige">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <span className="absolute top-5 left-5 bg-warm-ivory text-charcoal px-4 py-2 text-xs uppercase tracking-wider">
                  {service.category}
                </span>
              </div>

              {/* CONTENT */}
              <div className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-olive-green text-sm tracking-widest">
                    {service.number}
                  </span>

                  <span className="w-10 h-px bg-sand-beige" />
                </div>

                <h3 className="text-2xl font-light mb-4 group-hover:text-olive-green transition-colors">
                  {service.title}
                </h3>

                <p className="text-charcoal/60 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                <div className="border-t border-charcoal/15 pt-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-olive-green mb-4">
                    What's Included
                  </p>

                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-sm text-charcoal/65"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-sand-beige shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/Contact"
                  className="inline-flex items-center gap-3 mt-7 text-xs uppercase tracking-[0.18em] text-charcoal hover:text-olive-green transition-colors"
                >
                  Discuss This Service
                  <span className="text-lg">→</span>
                </Link>
              </div>
            </motion.article>
          ))}

        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="bg-sand-beige/30 px-6 md:px-16 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-olive-green uppercase tracking-[0.3em] text-xs mb-5">
              How We Work
            </p>

            <h2 className="text-4xl md:text-6xl font-light">
              From Vision to
              <span className="block italic text-olive-green">
                Reality.
              </span>
            </h2>

            <p className="text-charcoal/60 mt-6 leading-relaxed">
              A simple and thoughtful process that turns your ideas
              into beautifully designed spaces.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              {
                number: "01",
                title: "Consultation",
                description:
                  "We listen to your ideas, requirements and vision for the space.",
              },
              {
                number: "02",
                title: "Planning",
                description:
                  "We develop layouts, concepts and material selections.",
              },
              {
                number: "03",
                title: "Design",
                description:
                  "We refine every detail to create a cohesive design direction.",
              },
              {
                number: "04",
                title: "Completion",
                description:
                  "We bring the approved design vision together into your space.",
              },
            ].map((step, index) => (
              <motion.div
                key={step.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ delay: index * 0.1 }}
                className="border-t border-charcoal/20 pt-6"
              >
                <span className="text-olive-green text-sm tracking-widest">
                  {step.number}
                </span>

                <h3 className="text-2xl font-light mt-5 mb-4">
                  {step.title}
                </h3>

                <p className="text-sm text-charcoal/60 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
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
            Let's Create Together
          </p>

          <h2 className="text-4xl md:text-6xl font-light leading-tight">
            Ready to transform
            <span className="block italic text-sand-beige">
              your space?
            </span>
          </h2>

          <p className="text-warm-ivory/60 mt-7 leading-relaxed">
            Tell us about your ideas. Let's create something meaningful together.
          </p>

          <Link
            href="/contact"
            className="inline-block mt-10 bg-olive-green text-white px-9 py-4 text-sm uppercase tracking-[0.2em] hover:bg-sand-beige hover:text-charcoal transition-all duration-300"
          >
            Start Your Project →
          </Link>
        </motion.div>
      </section>

    </main>
  );
}
