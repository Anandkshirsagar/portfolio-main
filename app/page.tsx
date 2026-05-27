import Navbar from "@/components/Navbar";
import Hero from "@/sections/Hero";
import Projects from "@/sections/Projects";
import About from "@/sections/About";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";
import SectionDivider from "@/components/SectionDivider";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <SectionDivider />

        <Projects />

        <SectionDivider />

        <About />

        <SectionDivider />

        <Contact />
      </main>

      <Footer />
    </>
  );
}