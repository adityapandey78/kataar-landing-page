# Kataar, the landing pages

The pages that explain [Kataar](https://github.com/adityapandey78/kataar), a site to find shows and buy tickets for them. The shows stand in a queue: the soonest is in front, and nobody can pay to go first.

| Page | For |
|---|---|
| `/` | People who want to see a show. They walk along a queue of example shows, try to buy a better place in it, and pick a pretend seat |
| `/organizers` | People who put on shows. They name one, and see it sell |
| `/everything` | Both: all that Kataar does today, and the four things that it does not do yet |
| `/help` | Everybody: contact, and short answers about finding, buying, refunds, selling and Kataar itself |
| `/soon` | Whoever presses a button that leads into the app, while the app is not open yet |

Nothing here is real: the shows, the seats and the payment are played in the browser. There is no server, no account and no tracking.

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

Two settings are optional. They are read when the site is built, so build again after changing one.

- `NEXT_PUBLIC_APP_URL` is where the Kataar app runs as a demo. With it, the buttons lead to its `/demo/buyer` and `/demo/organizer`. Without it they open `/soon`.
- `NEXT_PUBLIC_CONTACT_EMAIL` is where people can write to. Anybody can read it on `/help`. Without it the page says that there is no address yet.

## Where things are

- `src/app`: the addresses.
- `src/modules/landing`: the pages, their parts, and the numbers behind them in `helpers`.
- `src/modules/help`: the questions and answers, all in `constants.ts`, and their page.
- `src/common`: what comes from the app's own design: buttons, the posters, the sounds, the city list.

The header and the footer are in `src/app/layout.tsx`, so every page has them. The header takes the colour of the section under it, from the names in `helpers/grounds.ts`.

`/everything` and `/help` say only what is built. When something new works in the app, add it there, and take it off the list of what is missing.

Colours and type are the app's. When one of them changes there, change it here too.

## How things move

The scroll plays every scene, forwards and back, with [GSAP](https://gsap.com) and its ScrollTrigger. [Lenis](https://lenis.dev) makes a mouse wheel glide.

- `hooks/use-scroll-scene.ts` sets a scene up. Some scenes stay on the screen while they play: they stand in a `.hold` (`landing.css`), which is plain `position: sticky`.
- The scroll changes only `transform` and `opacity`, and the shape of the curtain. Closed and open it is drawn with the same points (`helpers/curtain.ts`). Headings and buttons are never hidden by a scene.
- With reduced motion, and without JavaScript, nothing is held and every scene stands there finished.
