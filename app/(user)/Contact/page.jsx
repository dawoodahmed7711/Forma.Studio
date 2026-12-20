
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaInstagram  , FaFacebook , FaTwitter } from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function ContactPage() {
  // Separate states for every input
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [projectType, setProjectType] = useState("");
  const [projectDetails, setProjectDetails] = useState("");

  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Submit form data to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setErrorMessage("");

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName,
          email,
          phoneNumber,
          projectType,
          projectDetails,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setErrorMessage(result.message || "Something went wrong!");
        return;
      }

      // Clear all inputs after successful submission
      setFullName("");
      setEmail("");
      setPhoneNumber("");
      setProjectType("");
      setProjectDetails("");

      // Show success popup
      setShowSuccess(true);

    } catch (error) {
      console.log("Contact Form Error:", error);
      setErrorMessage("Unable to submit your inquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-warm-ivory text-charcoal overflow-hidden">

      {/* SUCCESS POPUP */}
      {showSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/60 px-5">

          <div className="bg-warm-ivory max-w-md w-full p-10 text-center shadow-xl">

            <div className="w-16 h-16 rounded-full bg-olive-green/15 text-olive-green flex items-center justify-center mx-auto mb-6 text-3xl">
              ✓
            </div>

            <h2 className="text-3xl font-light text-charcoal mb-4">
              Thank You!
            </h2>

            <p className="text-charcoal/65 leading-relaxed mb-8">
              Your query has been submitted.
              We will reach you soon.
            </p>

            <button
              type="button"
              onClick={() => setShowSuccess(false)}
              className="bg-olive-green text-white px-8 py-3 uppercase tracking-widest text-sm hover:bg-charcoal transition-all"
            >
              Close
            </button>

          </div>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="relative px-6 md:px-16 pt-28 pb-20">

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="max-w-5xl mx-auto text-center"
        >

          <p className="text-olive-green uppercase tracking-[0.35em] text-sm mb-6">
            Let's Create Something Beautiful
          </p>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light leading-tight">
            Let's Talk About
            <span className="block italic text-olive-green">
              Your Space.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto mt-8 text-charcoal/65 text-base md:text-lg leading-relaxed">
            Have a vision for your space? We'd love to hear about it.
            Tell us your ideas, and let's bring your dream interior to life.
          </p>

        </motion.div>
      </section>

      {/* CONTACT SECTION */}
      <section className="px-6 md:px-16 py-16 md:py-24">

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

          {/* LEFT SIDE - CONTACT INFORMATION */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >

            <p className="text-olive-green uppercase tracking-[0.25em] text-sm mb-5">
              Get In Touch
            </p>

            <h2 className="text-4xl md:text-5xl font-light leading-tight mb-6">
              Every great space
              <span className="italic text-olive-green"> starts </span>
              with a conversation.
            </h2>

            <p className="text-charcoal/65 leading-relaxed max-w-lg mb-12">
              Whether you're planning a complete transformation or simply
              looking for a fresh perspective, our team is here to help.
            </p>

            <div className="space-y-9">

              {/* EMAIL */}
              <div className="border-b border-charcoal/15 pb-7">

                <p className="text-xs uppercase tracking-[0.2em] text-olive-green mb-3">
                  Email Us
                </p>

                <a
                  href="mailto:hello@forma.studio"
                  className="text-xl md:text-2xl hover:text-olive-green transition-colors"
                >
                 forma@gmail.com
                </a>

              </div>

              {/* PHONE */}
              <div className="border-b border-charcoal/15 pb-7">

                <p className="text-xs uppercase tracking-[0.2em] text-olive-green mb-3">
                  Call Us
                </p>

                <a
                  href="tel:+923001234567"
                  className="text-xl md:text-2xl hover:text-olive-green transition-colors"
                >
                  +92 300 1234567
                </a>

              </div>

              {/* LOCATION */}
              <div className="border-b border-charcoal/15 pb-7">

                <p className="text-xs uppercase tracking-[0.2em] text-olive-green mb-3">
                  Visit Us
                </p>

                <p className="text-xl md:text-2xl">
                  Bahawalpur, Pakistan
                </p>

              </div>

            </div>

            <div className="mt-12">

              <p className="text-sm text-charcoal/55 mb-4">
                Follow our creative journey
              </p>

              <div className="flex gap-6 text-sm uppercase tracking-widest">

                <a href="#" className="hover:text-olive-green transition-colors">
                  <FaInstagram size={25}/>
                </a>

                <a href="#" className="hover:text-olive-green transition-colors">
                  <FaTwitter size={25}/>
                </a>

                <a href="#" className="hover:text-olive-green transition-colors">
                  <FaFacebook size={25}/>
                </a>

              </div>

            </div>

          </motion.div>

          {/* RIGHT SIDE - CONTACT FORM */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="bg-pure-white p-7 md:p-12 shadow-[0_15px_60px_rgba(41,43,39,0.06)]"
          >

            <p className="text-olive-green uppercase tracking-[0.25em] text-xs mb-4">
              Send An Inquiry
            </p>

            <h2 className="text-3xl md:text-4xl font-light mb-10">
              Tell Us About Your Project
            </h2>

            <form onSubmit={handleSubmit} className="space-y-7">

              {/* NAME */}
              <div>

                <label className="block text-sm mb-3">
                  Full Name *
                </label>

                <input
                  type="text"
                  name="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                  className="w-full border-b border-charcoal/20 bg-transparent py-3 outline-none focus:border-olive-green transition-colors placeholder:text-charcoal/35"
                />

              </div>

              {/* EMAIL */}
              <div>

                <label className="block text-sm mb-3">
                  Email Address *
                </label>

                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="w-full border-b border-charcoal/20 bg-transparent py-3 outline-none focus:border-olive-green transition-colors placeholder:text-charcoal/35"
                />

              </div>

              {/* PHONE */}
              <div>

                <label className="block text-sm mb-3">
                  Phone Number *
                </label>

                <input
                  type="tel"
                  name="phoneNumber"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+92 300 1234567"
                  required
                  className="w-full border-b border-charcoal/20 bg-transparent py-3 outline-none focus:border-olive-green transition-colors placeholder:text-charcoal/35"
                />

              </div>

              {/* PROJECT TYPE */}
              <div>

                <label className="block text-sm mb-3">
                  Project Type *
                </label>

                <select
                  name="projectType"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  required
                  className="w-full border-b border-charcoal/20 bg-transparent py-3 outline-none focus:border-olive-green transition-colors text-charcoal/70"
                >

                  <option value="">Select your project type</option>
                  <option value="Residential">Residential Interior</option>
                  <option value="Commercial">Commercial Interior</option>
                  <option value="Office">Office Design</option>
                  <option value="Renovation">Renovation</option>
                  <option value="Other">Other</option>

                </select>

              </div>

              {/* MESSAGE */}
              <div>

                <label className="block text-sm mb-3">
                  Tell Us About Your Project *
                </label>

                <textarea
                  name="projectDetails"
                  value={projectDetails}
                  onChange={(e) => setProjectDetails(e.target.value)}
                  rows="4"
                  placeholder="Describe your ideas, requirements and vision..."
                  required
                  className="w-full border-b border-charcoal/20 bg-transparent py-3 outline-none focus:border-olive-green transition-colors placeholder:text-charcoal/35 resize-none"
                />

              </div>

              {/* ERROR MESSAGE */}
              {errorMessage && (
                <p className="text-red-600 text-sm">
                  {errorMessage}
                </p>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-olive-green text-pure-white py-4 uppercase tracking-[0.2em] text-sm hover:bg-charcoal transition-all duration-300 disabled:opacity-60"
              >
                {loading ? "Submitting..." : "Send Inquiry →"}
              </button>

            </form>

          </motion.div>

        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-charcoal text-warm-ivory px-6 py-20 md:py-28 text-center">

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-3xl mx-auto"
        >

          <p className="text-sand-beige uppercase tracking-[0.3em] text-xs mb-6">
            Your Space, Your Story
          </p>

          <h2 className="text-4xl md:text-6xl font-light leading-tight">
            Let's make your
            <span className="block italic text-sand-beige">
              vision a reality.
            </span>
          </h2>

          <p className="text-warm-ivory/60 mt-7 leading-relaxed">
            Thoughtful design. Meaningful spaces. Timeless experiences.
          </p>

        </motion.div>

      </section>

    </main>
  );
}
