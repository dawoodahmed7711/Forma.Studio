
"use client";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  "All",
  "Residential",
  "Commercial",
  "Living Room",
  "Bedroom",
  "Kitchen",
];


const projects = [
  // RESIDENTIAL
  {
    id: 1,
    title: "The Olive Residence",
    category: "Residential",
    location: "Lahore, Pakistan",
    description: "A contemporary residence designed with warm textures, natural materials and timeless elegance.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200",
    year: "2026",
  },
  {
    id: 2,
    title: "The Minimal Residence",
    category: "Residential",
    location: "Multan, Pakistan",
    description: "A minimal home interior where simplicity meets comfort and thoughtful design.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200",
    year: "2025",
  },
  {
    id: 3,
    title: "The Urban Retreat",
    category: "Residential",
    location: "Islamabad, Pakistan",
    description: "A modern family home featuring elegant finishes, open spaces and a warm neutral palette.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
    year: "2026",
  },
  {
    id: 4,
    title: "The Sandstone Villa",
    category: "Residential",
    location: "Bahawalpur, Pakistan",
    description: "A refined villa interior blending natural stone, soft lighting and contemporary furniture.",
    image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1200",
    year: "2025",
  },

  // COMMERCIAL
  {
    id: 5,
    title: "FORMA Workspace",
    category: "Commercial",
    location: "Islamabad, Pakistan",
    description: "A modern workspace designed to encourage creativity, productivity and collaboration.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
    year: "2025",
  },
  {
    id: 6,
    title: "The Creative Studio",
    category: "Commercial",
    location: "Lahore, Pakistan",
    description: "A creative office environment with functional layouts and sophisticated interior details.",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200",
    year: "2026",
  },
  {
    id: 7,
    title: "The Modern Boutique",
    category: "Commercial",
    location: "Multan, Pakistan",
    description: "A boutique retail space combining premium displays, elegant lighting and modern finishes.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
    year: "2025",
  },
  {
    id: 8,
    title: "The Executive Office",
    category: "Commercial",
    location: "Karachi, Pakistan",
    description: "A professional office interior with a balance of luxury, comfort and functionality.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
    year: "2026",
  },

  // LIVING ROOM
  {
    id: 9,
    title: "Modern Living",
    category: "Living Room",
    location: "Islamabad, Pakistan",
    description: "A sophisticated living space combining minimal furniture, natural light and earthy tones.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
    year: "2026",
  },
  {
    id: 10,
    title: "The Olive Lounge",
    category: "Living Room",
    location: "Lahore, Pakistan",
    description: "A calming lounge with olive accents, comfortable seating and carefully layered textures.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200",
    year: "2025",
  },
  {
    id: 11,
    title: "The Contemporary Lounge",
    category: "Living Room",
    location: "Bahawalpur, Pakistan",
    description: "An inviting living room featuring statement furniture and warm architectural details.",
    image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1200",
    year: "2026",
  },
  {
    id: 12,
    title: "The Neutral Living",
    category: "Living Room",
    location: "Multan, Pakistan",
    description: "A timeless living area built around neutral colors, soft fabrics and natural light.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200",
    year: "2025",
  },

  // BEDROOM
  {
    id: 13,
    title: "The Serenity Suite",
    category: "Bedroom",
    location: "Bahawalpur, Pakistan",
    description: "A peaceful bedroom concept with soft neutral shades and carefully selected details.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200",
    year: "2025",
  },
  {
    id: 14,
    title: "The Royal Retreat",
    category: "Bedroom",
    location: "Lahore, Pakistan",
    description: "A luxurious bedroom featuring elegant furnishings, layered lighting and rich textures.",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200",
    year: "2026",
  },
  {
    id: 15,
    title: "The Minimal Suite",
    category: "Bedroom",
    location: "Islamabad, Pakistan",
    description: "A clean and peaceful bedroom with understated furniture and a soft color palette.",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200",
    year: "2025",
  },
  {
    id: 16,
    title: "The Warm Escape",
    category: "Bedroom",
    location: "Karachi, Pakistan",
    description: "A cozy bedroom designed around warm wood finishes, ambient lighting and comfort.",
    image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=1200",
    year: "2026",
  },

  // KITCHEN
  {
    id: 17,
    title: "The Modern Kitchen",
    category: "Kitchen",
    location: "Lahore, Pakistan",
    description: "A functional kitchen with clean lines, elegant finishes and a practical layout.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
    year: "2025",
  },
  {
    id: 18,
    title: "The Ivory Kitchen",
    category: "Kitchen",
    location: "Islamabad, Pakistan",
    description: "A bright kitchen featuring ivory cabinetry, refined surfaces and modern fittings.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200",
    year: "2026",
  },
  {
    id: 19,
    title: "The Natural Kitchen",
    category: "Kitchen",
    location: "Multan, Pakistan",
    description: "A warm kitchen design combining natural wood, practical storage and elegant details.",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200",
    year: "2025",
  },
  {
    id: 20,
    title: "The Contemporary Kitchen",
    category: "Kitchen",
    location: "Bahawalpur, Pakistan",
    description: "A contemporary cooking space with streamlined cabinetry and sophisticated finishes.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
    year: "2026",
  },
];


export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <main className="bg-warm-ivory text-charcoal overflow-hidden">

      {/* HERO SECTION */}
      <section className="px-6 md:px-16 pt-28 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto text-center"
        >
          <p className="text-olive-green uppercase tracking-[0.35em] text-sm mb-6">
            Our Portfolio
          </p>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light leading-tight">
            Spaces That
            <span className="block italic text-olive-green">
              Tell Stories.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto mt-8 text-charcoal/65 text-base md:text-lg leading-relaxed">
            Explore our collection of thoughtfully designed spaces.
            Every project reflects our passion for detail, creativity
            and timeless interior design.
          </p>
        </motion.div>
      </section>

      {/* PROJECT INTRO */}
      <section className="px-6 md:px-16 pb-16">
        <div className="max-w-7xl mx-auto border-t border-charcoal/15 pt-8 flex flex-col md:flex-row justify-between gap-5">
          <div>
            <p className="text-olive-green uppercase tracking-[0.25em] text-xs mb-3">
              Selected Works
            </p>
            <h2 className="text-3xl md:text-4xl font-light">
              Our Recent Projects
            </h2>
          </div>

          <p className="text-charcoal/55 max-w-sm leading-relaxed text-sm md:text-right">
            A selection of spaces designed to bring comfort,
            character and beauty into everyday living.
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

      {/* PROJECT GRID */}
      <section className="px-6 md:px-16 pb-28">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14">

          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.4 }}
                className="group"
              >
                {/* IMAGE */}
                <div className="relative overflow-hidden aspect-[4/3] bg-sand-beige">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-all duration-500" />

                  <span className="absolute top-5 left-5 bg-warm-ivory text-charcoal px-4 py-2 text-xs uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>

                {/* PROJECT DETAILS */}
                <div className="pt-6">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <p className="text-xs text-olive-green uppercase tracking-[0.2em] mb-3">
                        {project.location}
                      </p>

                      <h3 className="text-2xl md:text-3xl font-light group-hover:text-olive-green transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    <span className="text-sm text-charcoal/45">
                      {project.year}
                    </span>
                  </div>

                  <p className="text-charcoal/60 leading-relaxed text-sm mt-4 max-w-lg">
                    {project.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>

        </div>

        {filteredProjects.length === 0 && (
          <p className="text-center py-20 text-charcoal/50">
            No projects found in this category.
          </p>
        )}
      </section>

      {/* CTA SECTION */}
      <section className="bg-charcoal text-warm-ivory px-6 py-24 md:py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto"
        >
          <p className="text-sand-beige uppercase tracking-[0.3em] text-xs mb-6">
            Have Something In Mind?
          </p>

          <h2 className="text-4xl md:text-6xl font-light leading-tight">
            Your space could be
            <span className="block italic text-sand-beige">
              our next story.
            </span>
          </h2>

          <p className="text-warm-ivory/60 mt-7 leading-relaxed">
            Let's turn your ideas into a space you'll love.
          </p>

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
