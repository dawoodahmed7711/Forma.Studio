'use client'
import { FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import { handleImgError, ease, viewport, Reveal, Eyebrow } from "@/app/components/share/animations";

const interiorLayouts = {
  wide: { card: "md:col-span-6 aspect-[4/3]", pad: "p-gutter-xl", title: "text-headline-md" },
  tall: { card: "md:col-span-4 aspect-[3/4]", pad: "p-gutter-lg", title: "text-headline-sm" },
};

// TEMPORARY static data. Replace with the response from your database/API.
// Expected shape per item: { id, title, description, image, layout }
// `layout` is "wide" (6 cols, 4:3) or "tall" (4 cols, 3:4) and drives the 2 + 3 + 2 grid.
const interiors = [
  {
    id: 1,
    title: "Living Room Designs",
    description: "Sculptural seating, warm natural stone, and inviting daylight.",
    image: "https://unsplash.com/photos/hh8CQEJGS5Q/download?force=true&w=1600",
    layout: "wide",
  },
  {
    id: 2,
    title: "Kitchen Designs",
    description: "Honed travertine islands, custom oak millwork, and tactile hardware.",
    image: "https://unsplash.com/photos/0mAZ7W9JroQ/download?force=true&w=1600",
    layout: "wide",
  },
  {
    id: 3,
    title: "Bedroom Designs",
    description: "Restful sanctuaries layered in organic linen and soft morning light.",
    image: "https://unsplash.com/photos/Vbw92w2tUi8/download?force=true&w=1200",
    layout: "tall",
  },
  {
    id: 4,
    title: "TV Lounge Designs",
    description: "Acoustic warmth, recessed lighting, and deep tailored sectionals.",
    image: "https://unsplash.com/photos/Tk8ji91xeh0/download?force=true&w=1200",
    layout: "tall",
  },
  {
    id: 5,
    title: "Dining Room Designs",
    description: "Architectural tables and sculptural lighting for memorable gatherings.",
    image: "https://unsplash.com/photos/wKvOZqQIM9c/download?force=true&w=1200",
    layout: "tall",
  },
  {
    id: 6,
    title: "Bathroom Designs",
    description: "Spa-inspired stone baths, monolithic vanities, and aged bronze fixtures.",
    image: "https://unsplash.com/photos/JGfXR2a8RNg/download?force=true&w=1600",
    layout: "wide",
  },
  {
    id: 7,
    title: "Office Interiors",
    description: "Focused studies and executive studios crafted for clarity and calm.",
    image: "https://unsplash.com/photos/VRoK8MxTlHY/download?force=true&w=1600",
    layout: "wide",
  },
];

export default function Interiors() {
  return (
    <section id="interiors" className="bg-sand-beige py-section-sm md:py-section">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-2xl">
          <Reveal className="flex flex-col gap-gutter-sm max-w-2xl">
            <Eyebrow tone="dark">SPATIAL CURATION</Eyebrow>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal text-balance">Explore Our Interiors</h2>
            <p className="font-body text-body-md text-charcoal text-pretty">
              Discover thoughtfully designed spaces that combine beauty, comfort and functionality.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg">
            {interiors.map((item, index) => {
              const l = interiorLayouts[item.layout] ?? interiorLayouts.wide;
              return (
                <motion.a
                  key={item.id}
                  href="#cta"
                  initial={{ opacity: 0, y: 50, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.7, ease, delay: (index % 3) * 0.1 }}
                  className={`${l.card} group relative overflow-hidden rounded block bg-charcoal`}
                >
                  <img onError={handleImgError}
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-zoom ease-image-zoom"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/90 to-charcoal/25" aria-hidden="true" />
                  <div className={`absolute inset-x-0 bottom-0 ${l.pad} flex flex-col gap-gutter-xs text-pure-white`}>
                    <h3 className={`font-headline ${l.title}`}>{item.title}</h3>
                    <p className="font-body text-body-sm text-pure-white">{item.description}</p>
                    <span className="inline-flex items-center gap-gutter-xs font-label text-label-lg pt-gutter-xs">
                      <span>Explore Designs</span>
                      <FaArrowRight
                        className="text-body-md transition-transform duration-state-change group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>
  );
}