import ProjectTrack from '../ProjectTrack/ProjectTrack'

import './Playlist.css'

export default function Playlist({
  projects,
  activeProjectId,
  onSelectProject,
}) {
  return (
    <div className="playlist" aria-label="Playlist de projetos">
      {projects.map((project) => (
        <ProjectTrack
          key={project.id}
          project={project}
          isActive={project.id === activeProjectId}
          onSelect={() => onSelectProject(project.id)}
        />
      ))}
    </div>
  )
}