export const domain = 'storytimes.uk';
// Turn this on once leeds.storytimes.uk is connected in Cloudflare.
// Until then chapter links go to storytimes.uk/leeds/ so nothing is broken.
export const subdomainsLive = false;
export const chapterUrl = (slug) => (subdomainsLive ? `https://${slug}.${domain}/` : `/${slug}/`);
