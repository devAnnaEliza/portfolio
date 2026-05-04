import './Projects.css'
import ProjectTrack from '../../components/project/ProjectTrack'
import { getProjects } from '../../services/projectService'

export default function Projects() {
  const projects = getProjects()

  return (
    <section className="projects section" id="projects">
      <div className="container projects__inner">
        <div className="projects__header">
          <span className="section-kicker">Projetos</span>
          <h2 className="section-title">Projetos</h2>
        </div>

        <div className="projects__list">
          {projects.map((project) => (
            <ProjectTrack project={project} key={project.id} />
          ))}
        </div>
      </div>
    </section>
  )
}