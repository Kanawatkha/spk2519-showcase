import generatedCatalog from './generated/catalog.json';
import type { CatalogFile, RepoCatalogItem } from './types';

const catalog = generatedCatalog as CatalogFile;

export function getCatalog(): CatalogFile {
  return catalog;
}

export function getRepoById(repoId: string | undefined): RepoCatalogItem | undefined {
  if (!repoId) return undefined;
  return catalog.repos.find((repo) => repo.id === repoId);
}
