
"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const reasons = [
  {
    number: "01",
    title: "Personalized Approach",
    description: "Every project is designed around individual client needs and lifestyle.",
  },
  {
    number: "02",
    title: "Creative Excellence",
    description: "We combine innovative ideas with thoughtful design execution.",
  },
  {
    number: "03",
    title: "Attention to Detail",
    description: "We carefully consider materials, lighting, textures and finishes.",
  },
  {
    number: "04",
    title: "Quality & Craftsmanship",
    description: "We focus on delivering refined and beautifully executed interiors.",
  },
];

const stats = [
  { number: "50+", label: "Completed Projects" },
  { number: "35+", label: "Happy Clients" },
  { number: "5+", label: "Years of Experience" },
  { number: "07", label: "Design Categories" },
];

const team = [
  {
    role: "Principal Architect",
    name: "Team Member One",
    description:
      "Leads architectural direction, spatial planning, and structural transformations.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    role: "Senior Interior Designer",
    name: "Team Member Two",
    description:
      "Oversees bespoke millwork, lighting design, and 3D spatial visualization.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCJAlyognwHvRiPdm0lZXhcHDidFXYSoQhOiPd7ektE-eofM89Vy2YZ0NeI9CSPgHOxaCl_txebKjOPecY5ZARhLuEdGN9D4LydMHQZyixCDof64U6fo_jYg1tAOnkrQmVhV43tF68Pizy2vo_WWt7u43ErvUDaM41owaSmselk9Um7ZSjHFxYa9G9sNSS60vt9FzIHuJ7PvVNcBV-iUTf1qIKEB9mJBJybAMpit4u8tOsmcrWn4NCWpA",
  },
  {
    role: "Materials & Styling Director",
    name: "Team Member Three",
    description:
      "Curates natural stones, artisan textiles, and furnishings for every space.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCbOOgnEH7EZhQLk-17yAV71sbJgtJ80BxQ6esqjskfgCySn9HBGu7En6ZcWiAE6giDbQ8NLpF4sMDpx_N-Sf08zWBU9TqtgT2fCQCX7w1W0tv9xDtdW6M7PpK1-mu2zWeLiMFtEm3Imw7QuPD1u-eVKExABXtMgw8a15uJK4lixyHevQJN3JL137Ph3SQJjfwTyRtTOJ8HkNfCq7mYi49Yzd3pWlZLzpTrlm5jayKoWyKZstOj-it-Ig",
  },
];

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-9 bg-bronze" />
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive-green">
        {children}
      </span>
    </div>
  );
}

function Reveal({ children, className = "", variants = fadeUp }) {
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-warm-ivory">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[620px] items-center justify-center bg-charcoal px-6 py-28 text-center text-white">
        <motion.img
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          alt="FORMA interior design"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-charcoal/65" />

        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-6"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-semibold uppercase tracking-[0.3em] text-sand-beige"
          >
            Get to know us
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-serif text-4xl leading-tight md:text-6xl lg:text-7xl"
          >
            Creating Spaces That
            <br />
            <span className="italic text-sand-beige">Reflect Your Story.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="max-w-2xl text-sm leading-8 text-white/80 md:text-lg"
          >
            We believe every space has a story waiting to be told. Through
            thoughtful design and attention to detail, we create interiors
            that inspire everyday living.
          </motion.p>
        </motion.div>
      </section>

      {/* OUR STORY */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          <Reveal variants={fadeLeft} className="relative pb-14 pr-8 sm:pr-14">
            <img
              src="https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
              alt="FORMA interior space"
              className="aspect-[4/5] w-full object-cover"
            />

            <motion.img
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              src="https://images.unsplash.com/photo-1634392885534-7655859fb2f8?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
              alt="Interior design materials"
              className="absolute bottom-0 right-0 w-2/5 border-[8px] border-warm-ivory shadow-xl"
            />
          </Reveal>

          <Reveal variants={fadeRight} className="flex flex-col items-start gap-6">
            <SectionLabel>Our Story</SectionLabel>

            <h2 className="font-serif text-4xl leading-tight text-charcoal md:text-5xl">
              More Than Design.
              <br />
              <span className="italic text-olive-green">A Way of Living.</span>
            </h2>

            <p className="text-base leading-8 text-charcoal/80">
              FORMA is an interior design studio dedicated to transforming
              spaces into meaningful environments. We combine creativity,
              functionality and craftsmanship to deliver interiors that
              reflect the personalities and lifestyles of our clients.
            </p>

            <p className="text-sm leading-8 text-stone-600">
              Our commitment to quality, quiet innovation, and personalized
              spatial direction guides every commission—from initial
              architectural sketches to the final placement of bespoke
              furnishings and natural textures.
            </p>

            <Link
              href="/projects"
              className="mt-3 inline-flex items-center gap-3 bg-olive-green px-7 py-4 text-sm font-medium text-white transition hover:bg-charcoal"
            >
              Explore Our Projects <span>↗</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* OUR PHILOSOPHY */}
      <section className="bg-sand-beige/40 px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <Reveal className="flex flex-col gap-8">
            <div className="flex flex-col gap-6">
              <SectionLabel>Our Philosophy</SectionLabel>

              <h2 className="font-serif text-4xl leading-tight text-charcoal md:text-5xl">
                Beauty in
                <br />
                <span className="italic text-olive-green">Every Detail.</span>
              </h2>

              <p className="max-w-xl text-base leading-8 text-charcoal/80">
                Our approach is rooted in the belief that great design is not
                only about appearance. It is about creating functional,
                comfortable and timeless spaces that improve the way people
                experience their surroundings.
              </p>
            </div>

            <div className="divide-y divide-charcoal/15 border-t border-charcoal/20">
              {[
                {
                  title: "Thoughtful Functionality",
                  description:
                    "Every space should serve a purpose while maintaining visual harmony.",
                },
                {
                  title: "Timeless Aesthetics",
                  description:
                    "We focus on designs that remain beautiful beyond changing trends.",
                },
                {
                  title: "Personal Expression",
                  description:
                    "Every project should reflect the client's unique vision and lifestyle.",
                },
              ].map((item) => (
                <div key={item.title} className="py-6">
                  <h3 className="mb-2 font-serif text-xl text-charcoal">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-7 text-stone-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal variants={fadeRight}>
            <motion.img
              whileHover={{ scale: 1.025 }}
              transition={{ duration: 0.6 }}
              src="https://images.unsplash.com/photo-1658071623028-76dda8523b82?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
              alt="Minimal architectural interior"
              className="aspect-[4/5] w-full object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">

          <Reveal>
            <article className="flex h-full flex-col gap-6 border border-sand-beige bg-white/40 p-8 md:p-12">
              <SectionLabel>Our Mission</SectionLabel>
              <h3 className="font-serif text-2xl leading-relaxed text-charcoal md:text-3xl">
                “To transform everyday environments into beautiful, functional
                and inspiring spaces through creative design and exceptional
                attention to detail.”
              </h3>
            </article>
          </Reveal>

          <Reveal>
            <article className="flex h-full flex-col gap-6 border border-sand-beige bg-white/40 p-8 md:p-12">
              <SectionLabel>Our Vision</SectionLabel>
              <h3 className="font-serif text-2xl leading-relaxed text-charcoal md:text-3xl">
                “To become a trusted interior design studio known for timeless
                aesthetics, innovative solutions and meaningful spaces.”
              </h3>
            </article>
          </Reveal>

        </div>
      </section>

      {/* WHY CHOOSE FORMA */}
      <section className="border-y border-sand-beige/50 bg-white px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">

          <Reveal className="mb-16 flex flex-col items-center text-center">
            <SectionLabel>The FORMA Standard</SectionLabel>

            <h2 className="mt-5 font-serif text-4xl text-charcoal md:text-5xl">
              Why Work With Us?
            </h2>
          </Reveal>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {reasons.map((item) => (
              <motion.article
                variants={fadeUp}
                key={item.number}
                className="group border border-sand-beige/60 bg-warm-ivory p-7 transition duration-300 hover:-translate-y-2 hover:border-olive-green"
              >
                <span className="font-serif text-3xl text-sand-beige transition group-hover:text-olive-green">
                  {item.number}
                </span>

                <h3 className="mb-3 mt-8 font-serif text-xl text-charcoal">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-stone-600">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="bg-charcoal px-6 py-20 text-white md:px-12 md:py-24">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mx-auto grid max-w-7xl grid-cols-2 gap-10 md:grid-cols-4"
        >
          {stats.map((item) => (
            <motion.div
              variants={fadeUp}
              key={item.label}
              className="border-l-2 border-olive-green pl-5"
            >
              <h3 className="font-serif text-4xl text-warm-ivory md:text-5xl">
                {item.number}
              </h3>
              <p className="mt-3 text-xs uppercase tracking-widest text-white/70">
                {item.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* OUR TEAM */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">

          <Reveal className="mx-auto mb-16 max-w-2xl text-center">
            <div className="flex justify-center">
              <SectionLabel>Studio Leadership</SectionLabel>
            </div>

            <h2 className="mt-5 font-serif text-4xl text-charcoal md:text-5xl">
              The Creative Minds Behind FORMA.
            </h2>

            <p className="mt-5 text-sm leading-7 text-stone-600">
              Meet the people who bring ideas, creativity and expertise
              together to create exceptional spaces.
            </p>
          </Reveal>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-8 md:grid-cols-3"
          >
            {team.map((member) => (
              <motion.article
                variants={fadeUp}
                key={member.name}
                className="group overflow-hidden border border-sand-beige/60 bg-white"
              >
                <div className="overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.6 }}
                    src={member.image}
                    alt={member.role}
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>

                <div className="p-7">
                  <p className="text-xs font-semibold uppercase tracking-widest text-olive-green">
                    {member.role}
                  </p>

                  <h3 className="mb-3 mt-3 font-serif text-2xl text-charcoal">
                    {member.name}
                  </h3>

                  <p className="text-sm leading-7 text-stone-600">
                    {member.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-olive-green px-6 py-24 text-center text-white md:py-32">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-7">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/80">
            Start a Conversation
          </p>

          <h2 className="font-serif text-4xl leading-tight md:text-6xl">
            Have a Space
            <br />
            <span className="italic text-sand-beige">in Mind?</span>
          </h2>

          <p className="max-w-xl text-sm leading-8 text-white/80 md:text-base">
            Let's work together to transform your ideas into a space you'll
            love.
          </p>

          <Link
            href="/Contact"
            className="mt-3 inline-flex items-center gap-3 bg-white px-9 py-4 text-sm font-semibold text-charcoal transition hover:bg-warm-ivory"
          >
            Let's Talk <span>↗</span>
          </Link>
        </Reveal>
      </section>

    </main>
  );
}

