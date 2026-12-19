export function buildRepoRoute(
  repoId: string,
  params?: { view?: 'preview' | 'code'; entry?: string; file?: string },
): string {
  const search = new URLSearchParams();
  if (params?.view) search.set('view', params.view);
  if (params?.entry) search.set('entry', params.entry);
  if (params?.file) search.set('file', params.file);
  const qs = search.toString();
  return `/repo/${encodeURIComponent(repoId)}${qs ? `?${qs}` : ''}`;
}

export function resolveAssetUrl(
  relativePath: string,
  baseUrl: string = import.meta.env.BASE_URL,
): string {
  const cleanRel = relativePath.replace(/^\/+/, '');
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${normalizedBase}${cleanRel}`;
}
