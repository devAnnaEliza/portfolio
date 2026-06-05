import { useState } from "react";
import ProjectTrack from "../ProjectTrack/ProjectTrack";

import "./Playlist.css";

export default function Playlist({ projects }) {
  const [activeProjectId, setActiveProjectId] = useState(projects[0]?.id ?? null);

  function handleSelectProject(projectId) {
    setActiveProjectId((currentProjectId) =>
      currentProjectId === projectId ? null : projectId
    );
  }

  return (
    <div className="playlist">
      {projects.map((project) => (
        <ProjectTrack
          key={project.id}
          project={project}
          isActive={activeProjectId === project.id}
          onClick={() => handleSelectProject(project.id)}
        />
      ))}
    </div>
  );
}