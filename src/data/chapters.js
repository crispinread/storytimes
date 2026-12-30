// One JSON file per chapter in src/chapters. Add a file and the page appears.
const files = import.meta.glob('../chapters/*.json', { eager: true });
export const chapters = Object.values(files).map((f) => f.default).sort((a, b) => a.name.localeCompare(b.name));
export const day = (d, opts = { weekday: 'long', day: 'numeric', month: 'long' }) =>
  new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { ...opts, timeZone: 'Europe/London' }).replace(',', '');
