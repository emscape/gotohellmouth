# HellmouthCon

The interactive schedule, venue map and personal schedule for HellmouthCon, a Buffy the Vampire Slayer fan convention at Torrance High School in Torrance, CA.

**Live site: https://gotohellmouth.org**

> This is the live site's repository. `emscape/hellmouthcon-app-deprecated` is an older parallel build that is **not** deployed to gotohellmouth.org. Make changes here.

## Stack

Next.js 15 (App Router, static export), React 19, TypeScript, Tailwind CSS. There is no backend and no auth. A visitor's saved events are stored in the browser (`localStorage`, via `src/hooks/useMySchedule.ts`).

## Development

Requires Node 20.

```bash
npm ci
npm run dev        # http://localhost:3131
```

Before opening a PR:

```bash
npm run build      # static export to out/
npm run lint
npx tsc --noEmit
```

## Deployment

A push to `main` runs `.github/workflows/deploy-pages.yml`, which builds the static export and publishes it to GitHub Pages. The custom domain comes from `public/CNAME`.

## Where things live

- `src/data/events/` - schedule data (`saturday.ts`, `sunday.ts`); `src/data/rooms.ts`, `src/data/guests.ts`
- `src/app/` - pages: home, schedule, event detail, map, my schedule
- `src/components/` - schedule, map and site components
- `public/` - images, venue maps, `CNAME`

Schedule and guest data comes from the convention's published information; don't invent entries. See `CLAUDE.md` / `AGENTS.md` for working rules.
