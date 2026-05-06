import { useState } from 'react'
import { getProjects } from '../../services/projectService'
import { useScrollReveal } from '../../hooks/useScrollReveal'

import './Projects.css'

import ProjectOverlay from '../../components/project/ProjectOverlay'
import ProjectTrack from '../../components/project/ProjectTrack'

export default function Projects() {
  const projects = getProjects()
  const [selectedProject, setSelectedProject] = useState(null)
  const {
    revealRef,
    revealClassName,
  } = useScrollReveal({ once: false })

  function handleProjectSelect(project) {
    setSelectedProject(project)
  }

  function handleOverlayClose() {
    setSelectedProject(null)
  }

  return (
    <section 
      ref={revealRef}
      className="projects section"
      id="projects"
    >
      <div className={`container projects__inner reveal ${revealClassName}`}>
        <div className="projects__header">
          <span className="section-kicker">Projetos</span>
          <h2 className="section-title">Projetos</h2>
        </div>

        <div className={`projects__list stagger-group ${revealClassName}`}>
          {projects.map((project) => (
            <ProjectTrack
              project={project}
              key={project.id}
              onSelect={handleProjectSelect}
              className="stagger-item"
            />
          ))}
        </div>
      </div>

      <ProjectOverlay project={selectedProject} onClose={handleOverlayClose} />
    </section>
  )
}