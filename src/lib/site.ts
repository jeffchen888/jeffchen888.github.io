import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Publication = CollectionEntry<'publications'>;
export type Project = CollectionEntry<'projects'>;
export type Media = Project['data']['media'];

export async function getProfile() {
  const entry = await getEntry('profile', 'jeffrey');
  if (!entry) throw new Error('src/data/profile.yaml must define `jeffrey`.');
  return entry.data;
}

/** All publications, newest year first, then by `order` within the year. */
export async function getPublications() {
  const pubs = await getCollection('publications');
  return pubs.sort((a, b) => b.data.year - a.data.year || a.data.order - b.data.order);
}

/** Homepage Selected Publications, in `selected` order. */
export async function getSelectedPublications() {
  const pubs = await getCollection('publications', (p) => p.data.selected !== undefined);
  return pubs.sort((a, b) => (a.data.selected ?? 0) - (b.data.selected ?? 0));
}

export async function publicationFor(project: Project) {
  const pubs = await getCollection('publications', (p) => p.data.project?.id === project.id);
  if (pubs.length !== 1) {
    throw new Error(`Project "${project.id}" needs exactly one publication with project: ${project.id}`);
  }
  return pubs[0];
}

/** Homepage Featured Research, in `featured` order, each with its paper. */
export async function getFeatured() {
  const projects = await getCollection('projects', (p) => p.data.featured !== undefined);
  projects.sort((a, b) => (a.data.featured ?? 0) - (b.data.featured ?? 0));
  return Promise.all(projects.map(async (project) => ({ project, publication: await publicationFor(project) })));
}

export async function getProject(id: string) {
  return getEntry('projects', id);
}

export function projectLink(project: Project) {
  return project.data.external
    ? { href: project.data.external, external: true }
    : { href: `/research/${project.id}/`, external: false };
}

export function isExternal(url: string) {
  return /^https?:\/\//.test(url);
}

function escapeHtml(text: string) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/**
 * Escapes text and keeps hyphenated compounds ("Deadlock-Free") from breaking
 * across lines. With `noWidow`, the last two words also stay together.
 */
export function keepCompounds(text: string, { noWidow = false } = {}) {
  const source = noWidow ? text.replace(/ (\S+)$/, '\u00a0$1') : text;
  return escapeHtml(source).replace(/[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)+/gu, (w) => `<span class="nobr">${w}</span>`);
}

/** Escapes text and turns [label](url) into links. */
export function inlineLinks(text: string) {
  return escapeHtml(text).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => `<a href="${url}">${label}</a>`);
}

export function buildMonth() {
  return new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'America/New_York' });
}
