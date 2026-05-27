import { useEffect, useRef } from "react";
import "./Skills.css";

const skillAlbums = [
  {
    category: "Frontend",
    variant: "frontend",
    icon: "</>",
    tracks: ["React", "JavaScript", "Vite", "CSS", "Responsive UI", "Components"],
  },
  {
    category: "Backend",
    variant: "backend",
    icon: "⬢",
    tracks: ["FastAPI", "Node.js", "REST APIs", "Auth", "CRUD", "Integrations"],
  },
  {
    category: "Database",
    variant: "database",
    icon: "◎",
    tracks: ["PostgreSQL", "MongoDB", "SQL", "Modeling", "Neon", "Supabase"],
  },
  {
    category: "Cloud",
    variant: "cloud",
    icon: "☁",
    tracks: ["AWS", "Vercel", "Render", "Deploy", "Serverless", "Environments"],
  },
  {
    category: "Soft Skills",
    variant: "soft",
    icon: "✧",
    tracks: [
      "Communication",
      "Organization",
      "Creativity",
      "Focus",
      "Curiosity",
      "Adaptability",
    ],
  },
  {
    category: "Tools",
    variant: "tools",
    icon: "✦",
    tracks: ["Git", "GitHub", "VS Code", "Scrum", "Kanban", "Docs"],
  },
];

const infiniteAlbums = [...skillAlbums, ...skillAlbums, ...skillAlbums];

export default function Skills() {
  const carouselRef = useRef(null);
  const scrollTimeoutRef = useRef(null);

  function getSectionWidth() {
    const carousel = carouselRef.current;

    if (!carousel) return 0;

    return carousel.scrollWidth / 3;
  }

  function resetToMiddleIfNeeded() {
    const carousel = carouselRef.current;
    const sectionWidth = getSectionWidth();

    if (!carousel || !sectionWidth) return;

    if (carousel.scrollLeft < sectionWidth * 0.5) {
      carousel.scrollLeft += sectionWidth;
    }

    if (carousel.scrollLeft > sectionWidth * 1.5) {
      carousel.scrollLeft -= sectionWidth;
    }
  }

  function handleScroll() {
    window.clearTimeout(scrollTimeoutRef.current);

    scrollTimeoutRef.current = window.setTimeout(() => {
      resetToMiddleIfNeeded();
    }, 120);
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
    const sectionWidth = getSectionWidth();

    if (!carousel || !sectionWidth) return undefined;

    carousel.scrollLeft = sectionWidth;

    return () => {
      window.clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  return (
    <section className="skills section" id="skills">
      <div className="container skills__layout">
        <aside className="skills__rail" aria-hidden="true">
          <span className="skills__rail-text">discography</span>
        </aside>

        <div className="skills__content">
          <div className="skills__intro">
            <span className="skills__label">skills</span>

            <h2 className="skills__title">
              meu stack,
              <span>minhas ferramentas.</span>
            </h2>

            <p className="skills__description">
              Tecnologias e habilidades organizadas como uma pequena discografia
              visual do meu repertório técnico.
            </p>
          </div>

          <div className="skills__carousel-wrapper">
            <button
              className="skills__arrow skills__arrow--prev"
              type="button"
              onClick={() => scrollAlbums("prev")}
              aria-label="Ver álbuns anteriores"
            >
              ←
            </button>

            <div
              ref={carouselRef}
              className="skills__carousel"
              onScroll={handleScroll}
              aria-label="Discografia de habilidades"
            >
              {infiniteAlbums.map((album, index) => (
                <article
                  key={`${album.category}-${index}`}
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
              className="skills__arrow skills__arrow--next"
              type="button"
              onClick={() => scrollAlbums("next")}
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