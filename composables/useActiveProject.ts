import type { ProjectsCollectionItem } from '@nuxt/content'

/** The project being opened. Only its title gets a transition name, so only that title travels between pages. */
export const useActiveProject = () => {
  const active = useState<string>('activeProject', () => '')
  return {
    active,
    titleStyle: (path: string) => active.value === path ? { viewTransitionName: 'project-title' } : undefined
  }
}

export const fieldStyle = (project: ProjectsCollectionItem) => ({
  '--field': project.color,
  '--ink': project.ink === 'light' ? '#f5f6f8' : '#101114',
  '--btn-ink': project.color
})
