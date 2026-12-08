import { useRef, useState } from "react";
import {
  FiBarChart2, FiBookOpen, FiBox, FiCalendar, FiCloud, FiCompass, FiDisc,
  FiGitMerge, FiGrid, FiMail, FiMic, FiPlay, FiShoppingBag, FiTool, FiTriangle, FiX,
} from "react-icons/fi";
import { projectCatalog, projectFilters, upcomingProjects } from "../data/projectCatalog";

import "./ProjectsPage.css";

const coverIcons = {
  "loja-roccart": [FiBox, "copper"],
  "storekit-core": [FiShoppingBag, "green"],
  "elshay-lp": [FiTriangle, "paper"],
  "posicionados_site": [FiCompass, "blue"],
  "landing-core": [FiGrid, "paper"],
  "portfolio-pessoal": [FiDisc, "ink"],
  "scheduler-core": [FiCalendar, "copper"],
  "conviteinterativo": [FiMail, "blue"],
  "controlefinanceiro-python": [FiBarChart2, "paper"],
  "assistentevirtual-python": [FiMic, "green"],
  "consumoAPIclimatica-python": [FiCloud, "blue"],
  "desafiopython-b2bflow": [FiGitMerge, "copper"],
  "gerenciamento-de-ferramentas": [FiTool, "olive"],
  "projetos_academicos": [FiBookOpen, "paper"],
};

const filters = ["Todos", ...Object.keys(projectFilters)];
const views = { grid: "Grade", list: "Lista" };
const usableUrl = (url) => url && url !== "#";

export default function ProjectsPage() {
  const [filter, setFilter] = useState("Todos");
  const [view, setView] = useState("grid");
  const filtered = filter === "Todos"
    ? projectCatalog
    : projectCatalog.filter(({ id }) => projectFilters[filter].includes(id));

  return (
    <section className="projects-page section" aria-labelledby="projects-page-title">
      <div className="container projects-page__layout">
        <a className="projects-page__back" href="/#projects">← Voltar à home</a>
        <header className="projects-page__header">
          <h1 className="projects-page__title" id="projects-page-title">playlist completa.</h1>
          <p className="projects-page__count" aria-live="polite">{filtered.length} {filtered.length === 1 ? "faixa" : "faixas"}</p>
        </header>

        <div className="projects-page__controls">
          <div role="group" aria-label="Filtrar projetos">
            {filters.map((label) => (
              <button key={label} type="button" aria-pressed={filter === label} onClick={() => setFilter(label)}>
                {label}
              </button>
            ))}
          </div>
          <div className="projects-page__views" role="group" aria-label="Visualização">
            {Object.entries(views).map(([value, label]) => (
              <button key={value} type="button" aria-pressed={view === value} onClick={() => setView(value)}>{label}</button>
            ))}
          </div>
        </div>

        <div className="projects-page__catalog" data-view={view}>
          {filtered.map((project) => (
            <ProjectAlbum key={project.id} project={project} />
          ))}
        </div>

        {upcomingProjects.length > 0 && (
          <section className="projects-page__upcoming" aria-labelledby="upcoming-projects-title">
            <h2 id="upcoming-projects-title">próximas faixas.</h2>
            <ul>{upcomingProjects.map(({ title, status }) => <li key={title}>{title} · {status}</li>)}</ul>
          </section>
        )}
      </div>
    </section>
  );
}

function ProjectAlbum({ project }) {
  const [open, setOpen] = useState(false);
  const screenshotDialog = useRef(null);
  const [Icon, color] = coverIcons[project.id] ?? [FiDisc, "ink"];
  const detailsId = `details-${project.id}`;

  return (
    <article className="project-album" aria-labelledby={`album-${project.id}`}>
      <button className={`project-album__cover project-album__cover--${color}`}
        type="button" aria-label={`Detalhes de ${project.title}`}
        aria-expanded={open} aria-controls={detailsId} onClick={() => setOpen(!open)}>
        <span className="project-album__mark" aria-hidden="true">ae.</span>
        <Icon className="project-album__icon" aria-hidden="true" />
        <span className="project-album__cover-title" aria-hidden="true">{project.title}</span>
        <FiPlay className="project-album__play" aria-hidden="true" />
      </button>

      <div className="project-album__info">
        <h2 id={`album-${project.id}`}>{project.title}</h2>
        <p>{project.type}</p>
        {project.stack?.length > 0 && <p>{project.stack.join(" · ")}</p>}
        <div className="project-album__links">
          {project.id !== "scheduler-core" && usableUrl(project.githubUrl) && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
          {usableUrl(project.demoUrl) && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">Demo ↗</a>}
          {project.image?.src && (
            <button
              type="button"
              className="project-album__screenshot-trigger"
              aria-haspopup="dialog"
              onClick={() => screenshotDialog.current?.showModal()}
            >
              Ver captura
            </button>
          )}
        </div>
      </div>

      <div className="project-album__details" id={detailsId} hidden={!open}>
        <p>{project.description}</p>
      </div>

      {project.image?.src && (
        <dialog
          ref={screenshotDialog}
          className="project-album__screenshot"
          aria-labelledby={`screenshot-${project.id}`}
        >
          <header className="project-album__screenshot-header">
            <h2 id={`screenshot-${project.id}`}>{project.title}</h2>
            <form method="dialog">
              <button type="submit" aria-label="Fechar captura">
                <FiX aria-hidden="true" />
              </button>
            </form>
          </header>
          <img src={project.image.src} alt={project.image.alt || `Captura de ${project.title}`} loading="lazy" />
        </dialog>
      )}
    </article>
  );
}
