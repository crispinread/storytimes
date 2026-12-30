// Runs on Cloudflare Workers. Lets one build serve storytimes.uk and every chapter's own address.
// /luma/<calendar>.json gives the next event on a Luma calendar, so dates stay right between builds.
// leeds.storytimes.uk/ shows the /leeds/ page. Any other page there goes to the main site.
import { nextEvent } from '../src/data/luma.js';

const MAIN = 'storytimes.uk';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const calendar = url.pathname.match(/^\/luma\/(cal-\w+)\.json$/)?.[1];
    if (calendar) {
      try {
        const event = await nextEvent(calendar, { cf: { cacheTtl: 600, cacheEverything: true } });
        return Response.json(event, { headers: { 'cache-control': 'public, max-age=300' } });
      } catch {
        return Response.json({ error: 'Luma is not answering' }, { status: 502 });
      }
    }
    if (!url.hostname.endsWith('.' + MAIN)) return env.ASSETS.fetch(request);
    const slug = url.hostname.slice(0, -MAIN.length - 1);
    const main = (path) => Response.redirect(`https://${MAIN}${path}`, 302);

    if (slug === 'www') return main(url.pathname + url.search);
    if (url.pathname === `/${slug}` || url.pathname === `/${slug}/`) return Response.redirect(`https://${url.hostname}/`, 302);
    if (url.pathname === '/') {
      const page = await env.ASSETS.fetch(new Request(new URL(`/${slug}/`, url), request));
      return page.status === 404 ? main('/chapters/') : page;
    }
    // Styles, fonts and images are shared. Pages belong to the main site.
    if (/\.\w+$/.test(url.pathname)) return env.ASSETS.fetch(request);
    return main(url.pathname + url.search);
  },
};
