import openNext from '../.open-next/worker.js';

export * from '../.open-next/worker.js';

export default {
  fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);

    // Root .txt URLs are static files. Cloudflare normally serves existing
    // assets before invoking the Worker. If it does invoke the Worker for a
    // .txt URL, return the asset binding's response (including a real miss)
    // instead of falling through to OpenNext's failing 404 path.
    // robots.txt is a Next metadata route, not a public asset.
    if (pathname !== "/robots.txt" && /^\/[^/]*\.txt$/i.test(pathname)) {
      return env.ASSETS.fetch(request);
    }

    return openNext.fetch(request, env, ctx);
  },
};
