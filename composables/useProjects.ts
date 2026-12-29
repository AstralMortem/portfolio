import type { ProjectsCollectionItem } from '@nuxt/content'

/** All projects in display order, in the current language. */
export const useProjects = async () => {
  const { locale } = useI18n()
  return await useAsyncData(`projects-${locale.value}`, async () => {
    const projects = await queryCollection('projects').order('order', 'ASC').all()
    if (locale.value === 'en') return projects
    const translations = await queryCollection('projects_uk').all()
    return projects.map((project): ProjectsCollectionItem => {
      const translation = translations.find(t => t.path === `/uk${project.path}`)
      return translation ? { ...project, ...withoutEmpty(translation), path: project.path } : project
    })
  })
}

const withoutEmpty = <T extends object>(item: T) =>
  Object.fromEntries(Object.entries(item).filter(([, value]) => value != null)) as Partial<T>
