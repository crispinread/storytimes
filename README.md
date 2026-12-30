# StoryTimes

A one-hour evening where one person tells an honest story about what worked, what didn't and what they learned, using three slides. A local charity gets five minutes. Then everyone goes to the pub.

This is the site for storytimes.uk, open so you can copy it. If you'd like to run a StoryTimes chapter, [see what you get](https://storytimes.uk/playbook/): the playbook and Canva templates are shared with chapters we've agreed. For what you can copy, see [LICENSING.md](LICENSING.md).

## How it fits together

| Page | Where it comes from |
|---|---|
| Main site, storytimes.uk | `src/pages` |
| Playbook, the page about starting a chapter | `src/pages/playbook`, with pictures of the templates in `public/kit` |
| Style guide | Reads `src/styles/tokens.css`, the same file the whole site uses |
| Chapters, such as leeds.storytimes.uk | One file per chapter, in `src/chapters` |

## Change things

- **Colours, type and sizes:** edit `src/styles/tokens.css`. The site and the style guide both change.
- **The contact address:** edit `email` in `src/data/site.js`. Every email link uses it. It isn't in the footer, to keep spam down.
- **The story, chapter and charity forms:** edit the questions in Tally. To use your own forms, change `forms` in `src/data/site.js`.
- **The social links in the footer:** edit `socials` in `src/data/site.js`. Swap in your own, or remove a line to hide it. The logos are in `src/components/SocialIcon.astro`.
- **The next event on the homepage:** edit the event in Luma. The name, date, time, venue and booking link all come from the calendar set as `lumaCalendar` in the chapter's file, and changes show within about 15 minutes.
- **The list of dates on a chapter's page, or an event's booking link there:** edit `events` in the chapter's file.
- **Show a Luma calendar:** in Luma, open the calendar, then **Settings > Embed**. Copy the ID that starts `cal-` and set it as `lumaCalendar` in the chapter's file. The calendar shows once at least one event in that file has a booking link. After that, new Luma events appear by themselves.
- **Add a chapter:** copy `src/chapters/leeds.json` and change the details. Its page appears at `/slug/`. Its `poster` and `share` images live in `public/brand`; leave both out to use the main ones.

## Run it

`npm install`, then `npm run dev`. `npm run build` writes the site to `dist`.

## Put it online

On Cloudflare, go to **Workers & Pages** and create a Worker from this repository. Set the build command to `npm run build` and the deploy command to `npx wrangler deploy`. `wrangler.jsonc` holds the rest of the settings.

Then, in the Worker's **Domains** tab, add `storytimes.uk` and each chapter's address, such as `leeds.storytimes.uk`. `worker/index.js` shows the right chapter for each address. Connect a chapter's address before you add its file, because links to it go live straight away.

## Before launch

- Search for `<Todo` and `class="todo"`, and settle each one.
- Remove the `noindex` line in `src/layouts/Page.astro`.
