# Kataar, the landing pages

*We queue. You book.*

The pages that explain [Kataar](https://github.com/adityapandey78/kataar), a ticketing service for shows that sell out in minutes.

| Page | For |
|---|---|
| `/` | People who want to see a show. They stand in an example queue, pick a pretend seat and hold a pretend ticket |
| `/organizers` | People who put on shows. They name one, and see it sell |
| `/everything` | Both: all that Kataar does today, and the four things that it does not do yet |
| `/soon` | Whoever presses a button that leads into the app, while the app is not open yet |

Nothing here is real: the queue, the seats, the payment and the ticket are played in the browser. There is no server, no account and no tracking.

## Run it

Needs Node 24 and pnpm.

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3200.

| Command | Use |
|---|---|
| `pnpm lint`, `pnpm typecheck`, `pnpm test` | Rules, types and unit tests |
| `pnpm build` and then `pnpm test:e2e` | Walks through every page in Chrome, as a phone and as a desktop |

## Put it online

It is a static Next.js site, so it runs on Vercel without any settings: import the repository and deploy.

One setting is optional. `NEXT_PUBLIC_APP_URL` is the address of the Kataar app. With it, "Find an event", "Open your store" and the like lead into the app.
Without it they open `/soon`. It is read when the site is built, so build again after changing it.

## Where things are

- `src/app`: the addresses.
- `src/modules/landing`: the pages, their parts, and the numbers behind them in `helpers`.
- `src/common`: what comes from the app's own design: buttons, the ticket, the posters, the sounds, the city list.

The header and the footer are in `src/app/layout.tsx`, so every page has them. The header takes the colour of the section under it, from the names in `helpers/grounds.ts`.

`/everything` says only what is built. When something new works in the app, add it there, and take it off the list of what is missing.

Colours and type are the app's. When one of them changes there, change it here too.

## How things move

The scroll plays every scene, forwards and back, with [GSAP](https://gsap.com) and its ScrollTrigger. [Lenis](https://lenis.dev) makes a mouse wheel glide.

- `hooks/use-scroll-scene.ts` sets a scene up. Five scenes stay on the screen while they play: they stand in a `.hold` (`landing.css`), which is plain `position: sticky`.
- `hooks/use-walk.ts` moves the queue along, one step for each new bit of the page, and never back.
- The scroll changes only `transform` and `opacity`. Headings and buttons are never hidden by a scene.
- With reduced motion, and without JavaScript, nothing is held and every scene stands there finished.
