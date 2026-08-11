import { MotionConfig } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import { Connector } from "./components/SystemField";

function SectionConnector() {
  return (
    <div className="relative z-10 -my-10 flex justify-center" aria-hidden="true">
      <Connector height={90} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only z-[60] rounded-sm bg-ink px-4 py-2 text-sm text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <SectionConnector />
        <About />
        <Skills />
        <SectionConnector />
        <Projects />
        <Achievements />
        <SectionConnector />
        <Contact />
      </main>
    </MotionConfig>
  );
}
