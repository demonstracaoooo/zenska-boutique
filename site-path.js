export function sitePath(path) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
  return path?.startsWith('/') && !path.startsWith('//') ? base + path : path;
}
