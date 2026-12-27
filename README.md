# Kataar, the landing pages

The pages that explain [Kataar](https://github.com/adityapandey78/kataar), a site to find shows and buy tickets for them. The shows stand in a queue: the soonest is in front, and nobody can pay to go first.

| Page | For |
|---|---|
| `/` | People who want to see a show. Somebody holds up a poster, and below it they sift a queue of example shows, try to buy a better place in it, and pick a pretend seat |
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
| `pnpm format` | Prettier over the whole repository |
| `pnpm lint`, `pnpm typecheck`, `pnpm test` | Rules, types and unit tests |
| `pnpm build` and then `pnpm test:e2e` | Walks through every page in Chrome, as a phone and as a desktop |

## Put it online

It is a static Next.js site, so it runs on Vercel without any settings: import the repository and deploy.

Two settings are optional. They are read when the site is built, so build again after changing one.

- `NEXT_PUBLIC_APP_URL` is where the Kataar app runs as a demo. With it, the buttons lead to its `/demo/buyer` and `/demo/organizer`. Without it they open `/soon`.
- `NEXT_PUBLIC_CONTACT_EMAIL` is where people can write to. Anybody can read it on `/help`. Without it the page says that there is no address yet.

## Where things are

```
src/app                 the addresses, and nothing else
src/common              what several pages need; it knows none of them
src/modules/buyers      the page /
src/modules/organizers  the page /organizers
src/modules/everything  the page /everything
src/modules/help        the page /help
scripts                 the check of the rules below
e2e                     the browser tests
```

`common` and every module have the same folders inside, and only those they need:

| Folder | Holds |
|---|---|
| `pages` | One component per address. It puts the scenes in order |
| `components` | One scene or part per file, with its `.css` beside it |
| `hooks` | What needs React: the scroll, a timer, what a visitor pressed |
| `helpers` | Plain functions and rules, with their tests in `__test__` |
| `constants` | Words, numbers and texts that have a name |
| `types` | Types and interfaces, in a file named after the folder that uses them |
| `services` | Calls to an API. There is none yet, because these pages call none |

`common/styles` holds the inks, the grounds of the sections and what every scene shares.

## Rules

`pnpm lint` refuses what breaks them. They are the rules of the app's own repository.

- A module never imports another module. What two of them need moves to `common`.
- Imports begin with `@/`. Types stand in `types`, tests in `__test__`.
- No fixed word in the logic: `SALE_STAGE.HELD`, not `'held'`. Tests write the word itself, so that a changed constant fails them.
- Functions are arrow functions, `if` has braces, and no function is longer than 110 lines.
- Names say what a thing is for: a verb for a function, `is`, `has` or `can` for a yes or no. A comment says why, never what.
- The control library is imported in `common/components/aria` only, and loaded after the page.

`pnpm format` runs Prettier over everything.

## When the app changes

`/everything` and `/help` say only what is built. When something new works in the app, add it there, and take it off the list of what is missing.

Inks and type are the app's. The inks stand in `common/constants/ink.ts` and `common/styles/inks.css`, and a test compares the two.

## How things move

The scroll plays every scene, forwards and back, with [GSAP](https://gsap.com) and its ScrollTrigger. [Lenis](https://lenis.dev) makes a mouse wheel glide.

- `common/hooks/use-scroll-scene.ts` sets a scene up. Some scenes stay on the screen while they play: they stand in a `.pinned` (`common/styles/page.css`), which is plain `position: sticky`.
- The scroll changes only `transform` and `opacity`, and the shape of the curtain. Closed and open it is drawn with the same points (`modules/buyers/helpers/curtain.ts`). Headings and buttons are never hidden by a scene.
- With reduced motion, and without JavaScript, nothing is held and every scene stands there finished.

## Licence

All rights reserved. The code is public so that people can read it, and it is not open source: nobody may copy, change, distribute or use it without written permission.
The words that count are in [LICENSE](LICENSE).
