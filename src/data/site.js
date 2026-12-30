export const domain = 'storytimes.uk';
export const email = 'hello@storytimes.uk';
// An email link with the subject filled in.
export const mailto = (subject) => `mailto:${email}?subject=${encodeURIComponent(subject)}`;
// The Tally forms people fill in. Edit the questions at tally.so.
export const forms = {
  story: 'https://tally.so/r/M1Lryg',
  chapter: 'https://tally.so/r/laL0Zp',
  charity: 'https://tally.so/r/8NGjo5',
};
// Chapter links go to each chapter's own address, such as leeds.storytimes.uk.
// Connect a new chapter's address in Cloudflare before you add its file, or set this to false.
export const subdomainsLive = true;
export const chapterUrl = (slug) => (subdomainsLive ? `https://${slug}.${domain}/` : `/${slug}/`);
// Links in the footer of every page. Swap these for your own, or remove a line to hide it.
export const socials = [
  ['Instagram', 'https://www.instagram.com/storytimesuk/'],
  ['YouTube', 'https://www.youtube.com/@storytimesuk'],
  ['TikTok', 'https://www.tiktok.com/@storytimesuk'],
  ['Luma', 'https://luma.com/stls1'],
];
