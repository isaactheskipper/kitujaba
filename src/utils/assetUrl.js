/**
 * Resolve a `public/` path against Vite's base URL.
 *
 * The app is served from `/` in development and from `/kitujaba/` on GitHub
 * Pages. Public-folder assets are copied verbatim, so their URLs need the same
 * prefix as the bundle — otherwise every bottle and photograph 404s on the
 * deployed project site.
 *
 * In Node (the test runner) `import.meta.env` does not exist, so the path is
 * returned unchanged and the data modules keep their canonical `/images/...`
 * values.
 */
export function assetUrl(path) {
  if (!path || !path.startsWith('/')) return path;

  const base = (import.meta.env && import.meta.env.BASE_URL) || '/';
  return `${base.replace(/\/+$/, '')}${path}`;
}

export default assetUrl;
