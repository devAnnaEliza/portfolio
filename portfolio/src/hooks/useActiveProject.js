import { useMemo, useState } from 'react'

export function useActiveProject(projects) {
  const [activeProjectId, setActiveProjectId] = useState(null)

  const activeProject = useMemo(() => {
    if (!activeProjectId) {
      return null
    }

    return projects.find((project) => project.id === activeProjectId) ?? null
  }, [activeProjectId, projects])

  function selectProject(projectId) {
    setActiveProjectId((currentProjectId) => {
      return currentProjectId === projectId ? null : projectId
    })
  }

  return {
    activeProject,
    activeProjectId,
    selectProject,
  }
}