// Reads a Luma calendar's public feed, the one behind "Add iCal Subscription" on Luma.
// The site build and worker/index.js both use this file.
const zone = 'Europe/London';
const time = (d) => d.toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: zone }).replace(/\s/g, '').toLowerCase();
const date = (s = '') => new Date(s.replace(/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z$/, '$1-$2-$3T$4:$5:$6Z'));
const plain = (s = '') => s.replace(/\\n/gi, '\n').replace(/\\([,;\\])/g, '$1').trim();

export const parse = (ics) => ics.replace(/\r?\n[ \t]/g, '').split('BEGIN:VEVENT').slice(1).map((block) => {
  const get = (key) => block.match(new RegExp(`^${key}(?:;[^:\\r\\n]*)?:(.*)$`, 'm'))?.[1].trim();
  const start = date(get('DTSTART')), end = date(get('DTEND')), where = plain(get('LOCATION'));
  return {
    start, end, cancelled: get('STATUS') === 'CANCELLED',
    name: plain(get('SUMMARY')),
    // Luma puts a link here when the address is only for people who've booked.
    where: !where || where.startsWith('http') ? 'See Luma for the venue' : where,
    url: plain(get('DESCRIPTION')).match(/https:\/\/(?:luma\.com|lu\.ma)\/[\w-]+/)?.[0],
  };
}).filter((e) => !e.cancelled && e.url && !isNaN(e.start) && !isNaN(e.end));

// The next event as ready-to-show text, or null if nothing is coming up.
export const next = (events, now = new Date()) => {
  const e = events.filter((x) => x.end > now).sort((a, b) => a.start - b.start)[0];
  return e ? {
    name: e.name, where: e.where, url: e.url, ends: e.end.toISOString(),
    date: e.start.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: zone }).replace(',', ''),
    time: `${time(e.start)} to ${time(e.end)}`,
  } : null;
};

export const nextEvent = async (calendar, options = {}) => {
  const res = await fetch(`https://api2.luma.com/ics/get?entity=calendar&id=${calendar}`, { signal: AbortSignal.timeout(8000), ...options });
  if (!res.ok) throw new Error(`Luma answered ${res.status}`);
  return next(parse(await res.text()));
};
