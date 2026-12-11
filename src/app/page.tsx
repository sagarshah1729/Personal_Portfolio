import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Expertise from "@/components/Expertise";
import Impact from "@/components/Impact";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Speaking from "@/components/Speaking";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <SmoothScroll>
      <Nav />
      <main>
        <Hero />
        <Expertise />
        <Impact />
        <Experience />
        <Projects />
        <Speaking />
        <About />
        <Contact />
      </main>
    </SmoothScroll>
  );
}
