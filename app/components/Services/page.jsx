'use client'
import { motion } from "framer-motion";
import { handleImgError, ease, fadeUp, stagger, viewport, Reveal, Eyebrow } from "@/app/components/share/animations";

// TEMPORARY static data. Replace with the response from your database/API.
// Expected shape per item: { id, icon, title, description, image }
// `icon` is a Material Symbols Outlined name.
const services = [
  {
    id: 1,
    image: "https://unsplash.com/photos/nl_jlechVJA/download?force=true&w=1000",
    icon: "Dining",
    title: "Residential Interior Design",
    description:
      "Complete interior architecture and bespoke furnishings for private residences, villas, and urban apartments.",
  },
  {
    id: 2,
    image: "https://unsplash.com/photos/bWap8Ce24ak/download?force=true&w=1000",
    icon: "Apartment",
    title: "Commercial Interior Design",
    description:
      "Refined hospitality spaces, boutique galleries, and executive studios designed around brand identity.",
  },
  {
    id: 3,
    image: "https://unsplash.com/photos/41o2UJWlx6U/download?force=true&w=1000",
    icon: "BathRooms",
    title: "3D Visualization",
    description:
      "Photorealistic architectural renderings and lighting studies that let you experience every room before build.",
  },
  {
    id: 4,
    image: "https://unsplash.com/photos/s9U9wTy1pmw/download?force=true&w=1000",
    icon: "Architecture",
    title: "Space Planning",
    description:
      "Thoughtful circulation, sightlines, and structural zoning that maximize natural light and daily flow.",
  },
  {
    id: 5,
    image: "https://unsplash.com/photos/ooDvIpnXkwo/download?force=true&w=1000",
    icon: "Furniture",
    title: "Furniture & Material Selection",
    description:
      "Curation of natural stones, custom millwork, artisanal textiles, and heirloom furniture pieces.",
  },
  {
    id: 6,
    image: "https://unsplash.com/photos/xuq5LucyvNM/download?force=true&w=1000",
    icon: "Construction",
    title: "Interior Renovation",
    description:
      "Sensitive architectural transformations that modernize existing structures while honoring their character.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-warm-ivory py-section-sm md:py-section">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-2xl">
          <Reveal className="flex flex-col items-center text-center gap-gutter-sm max-w-2xl mx-auto">
            <Eyebrow center>DISCIPLINES</Eyebrow>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal text-balance">What We Do</h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              From initial architectural feasibility through final styling, our studio delivers cohesive end-to-end interior architecture.
            </p>
          </Reveal>

          <motion.div
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch"
          >
            {services.map((service) => (
              <motion.div
                key={service.id}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="group bg-pure-white rounded border border-ivory-border overflow-hidden flex flex-col h-full"
              >
                <div className="overflow-hidden bg-sand-soft">
                  <img
                    onError={handleImgError}
                    src={service.image}
                    alt={service.title}
                    className="w-full aspect-[16/10] object-cover group-hover:scale-105 transition-transform duration-image-zoom ease-image-zoom"
                  />
                </div>
                <div className="p-gutter-xl flex flex-col gap-gutter-sm">
                  <span className="material-symbols-outlined text-headline-md text-olive-green" aria-hidden="true">
                    {service.icon}
                  </span>
                  <h3 className="font-headline text-headline-sm text-charcoal">{service.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
  );
}