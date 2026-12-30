export const domain = 'storytimes.uk';
// Chapter links go to each chapter's own address, such as leeds.storytimes.uk.
// Connect a new chapter's address in Cloudflare before you add its file, or set this to false.
export const subdomainsLive = true;
export const chapterUrl = (slug) => (subdomainsLive ? `https://${slug}.${domain}/` : `/${slug}/`);
