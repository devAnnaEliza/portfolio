import { projects } from '../data/projects'

export function getProjects() {
  return projects
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured)
}

export function getProjectById(projectId) {
  return projects.find((project) => project.id === projectId)
}