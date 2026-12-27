// Retire old homepage variants without stripping filters or campaign attribution.
const legacyParameters = ['cat', 'attachment_id', 'elementor_library'];

export default function legacyHomeQuery(request) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return;

  const url = new URL(request.url);
  if (url.pathname !== '/') return;

  let changed = false;
  for (const parameter of legacyParameters) {
    if (url.searchParams.has(parameter)) {
      url.searchParams.delete(parameter);
      changed = true;
    }
  }
  if (!changed) return;

  // A relative Location works on production and Deploy Preview domains alike.
  return new Response(null, {
    status: 301,
    headers: { Location: url.pathname + url.search },
  });
}

// Keep method filtering in the handler: Netlify's manifest does not accept HEAD.
export const config = { path: '/' };
