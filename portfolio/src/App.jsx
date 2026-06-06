import PageShell from "./components/layout/PageShell/PageShell";

import Hero from "./sections/Hero/Hero";
import Skills from "./sections/Skills/Skills";
import Projects from "./sections/Projects/Projects";
import About from "./sections/About/About";
import Contact from "./sections/Contact/Contact";

import "./styles/texture.css";

export default function App() {
  return (
    <PageShell>
      <main className="page-texture">
        <Hero />
        <Skills />
        <Projects />
        <About />
        <Contact />
      </main>
    </PageShell>
  );
}