export const domain = 'storytimes.uk';
export const email = 'hello@storytimes.uk';
// An email link with the subject filled in.
export const mailto = (subject) => `mailto:${email}?subject=${encodeURIComponent(subject)}`;
// Chapter links go to each chapter's own address, such as leeds.storytimes.uk.
// Connect a new chapter's address in Cloudflare before you add its file, or set this to false.
export const subdomainsLive = true;
export const chapterUrl = (slug) => (subdomainsLive ? `https://${slug}.${domain}/` : `/${slug}/`);
