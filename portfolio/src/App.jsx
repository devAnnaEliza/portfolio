import PageShell from "./components/layout/PageShell/PageShell";

import Hero from "./sections/Hero/Hero";
import Skills from "./sections/Skills/Skills";
import Projects from "./sections/Projects/Projects";
import About from "./sections/About/About";
import Contact from "./sections/Contact/Contact";
import ProjectsPage from "./pages/ProjectsPage";

import "./styles/texture.css";

export default function App() {
  const isProjectsPage = /^\/projects\/?$/.test(window.location.pathname);

  return (
    <PageShell isProjectsPage={isProjectsPage}>
      {isProjectsPage ? (
        <ProjectsPage />
      ) : (
        <>
          <Hero />
          <Skills />
          <Projects />
          <About />
        </>
      )}
      <Contact />
    </PageShell>
  );
}
