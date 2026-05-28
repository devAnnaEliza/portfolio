import ProjectTrack from "../ProjectTrack/ProjectTrack";

import "./Playlist.css";

export default function Playlist({ projects, activeProjectId, onProjectClick }) {
  return (
    <div className="playlist" aria-label="Lista de projetos">
      {projects.map((project) => (
        <ProjectTrack
          key={project.id}
          project={project}
          isActive={activeProjectId === project.id}
          onClick={() => onProjectClick(project.id)}
        />
      ))}
    </div>
  );
}