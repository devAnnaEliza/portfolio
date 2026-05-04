import { useState } from 'react'
import './Projects.css'
import ProjectOverlay from '../../components/project/ProjectOverlay'
import ProjectTrack from '../../components/project/ProjectTrack'
import { getProjects } from '../../services/projectService'

export default function Projects() {
  const projects = getProjects()
  const [selectedProject, setSelectedProject] = useState(null)

  function handleProjectSelect(project) {
    setSelectedProject(project)
  }

  function handleOverlayClose() {
    setSelectedProject(null)
  }

  return (
    <section className="projects section" id="projects">
      <div className="container projects__inner">
        <div className="projects__header">
          <span className="section-kicker">Projetos</span>
          <h2 className="section-title">Projetos</h2>
        </div>

        <div className="projects__list">
          {projects.map((project) => (
            <ProjectTrack
              project={project}
              key={project.id}
              onSelect={handleProjectSelect}
            />
          ))}
        </div>
      </div>

      <ProjectOverlay project={selectedProject} onClose={handleOverlayClose} />
    </section>
  )
}