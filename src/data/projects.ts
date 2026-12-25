/** Access to the project content collection. */
import { getCollection, type CollectionEntry } from 'astro:content';
import { base } from './site';

export type Project = CollectionEntry<'projects'>;

export const projectUrl = (project: Project) => `${base}projects/${project.id}/`;

/** Everything shown on the homepage, in display order. */
export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection('projects', ({ data }) => data.status !== 'hidden');
  return projects.sort((a, b) => a.data.order - b.data.order);
}
