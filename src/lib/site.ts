const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function sitePath(route = '/') {
  const normalized = route.startsWith('/') ? route : `/${route}`;
  return `${base}${normalized}`;
}

export function postPath(slug: string) {
  return sitePath(`/writing/${slug}/`);
}
