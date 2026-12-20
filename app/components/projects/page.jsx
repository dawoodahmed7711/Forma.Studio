'use client'
import { FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import { handleImgError, ease, Reveal, Eyebrow } from "@/app/components/share/animations";
import Link from "next/link";

// TEMPORARY static data. Replace with the response from your database/API.
const projects = [
  {
    id: 1,
    title: "Modern Luxury Villa",
    meta: "Residential Architecture · Beverly Hills, CA",
    image: "https://unsplash.com/photos/n4yGeEvisUA/download?force=true&w=1600",
    span: "md:col-span-7",
    aspect: "aspect-[4/3]",
  },
  {
    id: 2,
    title: "Contemporary Family Residence",
    meta: "Full-Home Interior · Pasadena, CA",
    image: "https://unsplash.com/photos/LrAvlHZtW-Y/download?force=true&w=1600",
    span: "md:col-span-5",
    aspect: "aspect-[4/5]",
  },
  {
    id: 3,
    title: "Minimalist Urban Apartment",
    meta: "Penthouse Renovation · Tribeca, NY",
    image: "https://unsplash.com/photos/raMejfP1E4o/download?force=true&w=1600",
    span: "md:col-span-5",
    aspect: "aspect-[4/3]",
  },
  {
    id: 4,
    title: "Premium Office Interior",
    meta: "Commercial Studio · San Francisco, CA",
    image: "https://unsplash.com/photos/ePhpXlJ6H2g/download?force=true&w=1600",
    span: "md:col-span-7",
    aspect: "aspect-[16/10]",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-warm-ivory py-section-sm md:py-section border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-2xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <Reveal className="flex flex-col gap-gutter-sm max-w-2xl">
              <Eyebrow>PORTFOLIO</Eyebrow>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-charcoal text-balance">Our Selected Projects</h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                A curated collection of completed residences, penthouses, and architectural workplaces shaped by light, material honesty, and proportion.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="self-start md:self-auto shrink-0">
              <a
                href="#interiors"
                className="inline-flex items-center justify-center bg-olive-green text-pure-white px-gutter-xl py-gutter-md rounded hover:bg-olive-deep transition-colors duration-state-change"
              >
                <span className="font-label text-label-lg">View All Projects</span>
              </a>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
            {projects.map((p) => (
              <Reveal as="article" key={p.title} className={`${p.span} group flex flex-col gap-gutter-md`}>
                <div className="overflow-hidden rounded bg-sand-soft">
                  <img onError={handleImgError}
                    src={p.image}
                    alt={p.title}
                    className={`w-full ${p.aspect} object-cover group-hover:scale-105 transition-transform duration-image-zoom ease-image-zoom`}
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">{p.meta}</span>
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm">
                    <h3 className="font-headline text-headline-md text-charcoal">{p.title}</h3>
                    <Link
                      href="/Projects"
                      className="group inline-flex items-center gap-gutter-xs font-label text-label-lg text-olive-deep hover:text-charcoal transition-colors duration-state-change shrink-0"
                    >
                      <span>Explore Project</span>
                      <FaArrowRight
                        className="text-body-md transition-transform duration-state-change group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
  );
}