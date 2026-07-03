/**
 * Resolve a public asset path correctly in every environment:
 * - local dev (PUBLIC_URL = '')
 * - GitHub Pages (PUBLIC_URL = https://<user>.github.io/portfolio/)
 * Normalizes any trailing slash so we never emit double slashes.
 */
const BASE = (process.env.PUBLIC_URL || '').replace(/\/+$/, '');

export default function asset(path) {
  return `${BASE}${path.startsWith('/') ? path : `/${path}`}`;
}
