import { useEffect, useRef, useState } from "react";
import {  FiMonitor,  FiServer,  FiDatabase,  FiCloud,  FiUsers,  FiTool,} from "react-icons/fi";

import "./Skills.css";

const skillAlbums = [
  {
    category: "Frontend",
    variant: "frontend",
    icon: <FiMonitor />,
    tracks: [
      "React",
      "JavaScript",
      "Vite",
      "CSS",
      "Responsive UI",
      "Components",
    ],
  },
  {
    category: "Backend",
    variant: "backend",
    icon: <FiServer />,
    tracks: [
      "FastAPI", 
      "Node.js", 
      "REST APIs", 
      "Auth", 
      "CRUD", 
      "Integrations"
    ],
  },
  {
    category: "Database",
    variant: "database",
    icon: <FiDatabase />,
    tracks: [
      "PostgreSQL", 
      "MongoDB", 
      "SQL", 
      "Modeling", 
      "Neon", 
      "Supabase"
    ],
  },
  {
    category: "Cloud",
    variant: "cloud",
    icon: <FiCloud />,
    tracks: [
      "AWS", 
      "Vercel", 
      "Render", 
      "Deploy", 
      "Serverless", 
      "Environments"
    ],
  },
  {
    category: "Soft Skills",
    variant: "soft",
    icon: <FiUsers />,
    tracks: [
      "Comunicação",
      "Organização",
      "Criatividade",
      "Foco",
      "Curiosidade",
      "Adaptabilidade",
    ],
  },
  {
    category: "Tools",
    variant: "tools",
    icon: <FiTool />,
    tracks: [
      "Git",
      "GitHub",
      "VS Code",
      "Scrum",
      "Kanban",
      "Docs"
    ],
  },
];

export default function Skills() {
  const carouselRef = useRef(null);

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  function updateScrollState() {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const maxScrollLeft = carousel.scrollWidth - carousel.clientWidth;
    const currentScrollLeft = carousel.scrollLeft;

    setCanScrollPrev(currentScrollLeft > 1);
    setCanScrollNext(currentScrollLeft < maxScrollLeft - 1);
  }

  function scrollAlbums(direction) {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const scrollAmount = carousel.clientWidth * 0.72;

    carousel.scrollBy({
      left: direction === "next" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  }

  useEffect(() => {
    const carousel = carouselRef.current;

    if (!carousel) return undefined;

    updateScrollState();

    carousel.addEventListener("scroll", updateScrollState);
    window.addEventListener("resize", updateScrollState);

    return () => {
      carousel.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  return (
    <section className="skills section" id="skills">
      <div className="container skills__layout">
        <aside className="skills__rail" aria-hidden="true">
          <span className="skills__rail-text">discografia</span>
        </aside>

        <div className="skills__content">
          <div className="skills__intro">
            <span className="skills__label">tecnologias</span>

            <h2 className="skills__title">
              soft &<span>hard skills.</span>
            </h2>

            <p className="skills__description">
              Tecnologias e habilidades organizadas como uma pequena discografia
              visual do meu repertório técnico.
            </p>
          </div>

          <div className="skills__carousel-wrapper">
            <button
              className={`skills__arrow skills__arrow--prev ${
                !canScrollPrev ? "is-disabled" : ""
              }`}
              type="button"
              onClick={() => scrollAlbums("prev")}
              disabled={!canScrollPrev}
              aria-label="Ver álbuns anteriores"
            >
              ←
            </button>

            <div
              ref={carouselRef}
              className="skills__carousel"
              aria-label="Discografia de habilidades"
            >
              {skillAlbums.map((album) => (
                <article
                  key={album.category}
                  className={`skills__album skills__album--${album.variant}`}
                >
                  <div className="skills__album-inner">
                    <h3 className="skills__album-title">{album.category}</h3>

                    <span className="skills__album-divider" />

                    <ul className="skills__tracks">
                      {album.tracks.map((track) => (
                        <li key={track} className="skills__track">
                          {track}
                        </li>
                      ))}
                    </ul>

                    <span className="skills__album-icon" aria-hidden="true">
                      {album.icon}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            <button
              className={`skills__arrow skills__arrow--next ${
                !canScrollNext ? "is-disabled" : ""
              }`}
              type="button"
              onClick={() => scrollAlbums("next")}
              disabled={!canScrollNext}
              aria-label="Ver próximos álbuns"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}