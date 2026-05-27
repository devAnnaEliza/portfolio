import { projects } from '../../data/projects'
import { useActiveProject } from '../../hooks/useActiveProject'

import NowPlaying from '../../components/projects/NowPlaying/NowPlaying'
import Playlist from '../../components/projects/Playlist/Playlist'

import './Projects.css'

export default function Projects() {
  const {
    activeProject,
    activeProjectId,
    selectProject,
  } = useActiveProject(projects)

  return (
    <section className="projects section" id="projects">
      <div className="container projects__layout">
        <div className="projects__header">
          <div>
            <span className="projects__label">playlist</span>

            <h2 className="projects__title">
              projetos em destaque
            </h2>
          </div>

          <span className="projects__hint">
            selecione uma faixa para ouvir →
          </span>
        </div>

        <div className={`projects__stage ${activeProject ? 'has-active-project' : ''}`}>
          <Playlist
            projects={projects}
            activeProjectId={activeProjectId}
            onSelectProject={selectProject}
          />

          {activeProject && (
            <NowPlaying project={activeProject} />
          )}
        </div>
      </div>
    </section>
  )
}