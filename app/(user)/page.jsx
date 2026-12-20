import Hero from "@/app/components/Hero/page";
import About from "@/app/components/About/page";
import Projects from "@/app/components/projects/page";
import Interiors from "@/app/components/Interiors/page";
import Services from "@/app/components/Services/page";
import Process from "@/app/components/Process/page";
import WhyChooseUs from "@/app/components/WhyChooseUs/page";
import Testimonials from "@/app/components/Testimonals/page";
import Cta from "@/app/components/CTA/page";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
      <Interiors />
      <Services />
      <Process />
      <WhyChooseUs />
      <Testimonials />
      <Cta />
    </main>
  );
}
