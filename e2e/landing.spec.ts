import { expect, type Locator, type Page, test } from '@playwright/test';

const WELCOME_BACK = /^Welcome back\. \d+ ahead\. Place kept\.$/;
const numberIn = (text: string) => Number(/\d[\d,]*/.exec(text)![0].replaceAll(',', ''));
const draw = (page: Page) => page.getByRole('region', { name: 'Refresh all you like.' });
const closed = (page: Page) => page.getByRole('dialog', { name: 'Page closed' });
/** The first press may come before the page listens. Never again once it worked: what it opens may cover the button. */
const pressUntil = (button: Locator, seen: Locator) =>
  expect(async () => {
    if (!(await seen.isVisible())) await button.click({ timeout: 1_000 });
    await expect(seen).toBeVisible({ timeout: 1_000 });
  }).toPass();
const closeThePage = (page: Page) => pressUntil(draw(page).getByRole('button', { name: 'Close the page' }), closed(page));
const lookAway = (page: Page, away: boolean) =>
  page.evaluate((state) => {
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => state });
    document.dispatchEvent(new Event('visibilitychange'));
  }, away ? 'hidden' : 'visible');
const counter = (page: Page) => page.getByRole('region', { name: 'Your turn. Pick a seat.' });

test('a visitor says what and where, and is told while there is no app that would know it', async ({ page }) => {
  await page.goto('/');
  await chooseInFinder(page, 'What kind?', 'Comedy');
  await expect(page.getByRole('button', { name: 'What kind?' })).toContainText('Comedy');
  // By the name people say, not only by the one on the map
  await chooseInFinder(page, 'Which city?', /^Bengaluru/, 'bangalore');
  await expect(page.getByRole('button', { name: 'Which city?' })).toContainText('Bengaluru');
  await page.locator('.finder').getByRole('link', { name: 'Find an event' }).click();
  await page.waitForURL('**/soon');
  await expect(page.getByRole('heading', { level: 1, name: "You're early." })).toBeVisible();
  await page.getByRole('link', { name: 'See what you get' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'We do more than queue.' })).toBeVisible();
});

test('every link leads somewhere', async ({ page, request }) => {
  for (const path of ['/', '/organizers', '/everything', '/soon', '/no-such-page']) {
    await page.goto(path);
    const links = await page.locator('a[href^="/"]').evaluateAll((found) => [...new Set(found.map((link) => link.getAttribute('href')!))]);
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) expect((await request.get(link)).status(), link).toBe(200);
  }
  // Both halves of the page that shows everything are there to be linked to
  await page.goto('/everything');
  for (const half of ['#going', '#selling']) await expect(page.locator(half)).toHaveCount(1);
});

const headerOf = (page: Page) => page.getByRole('banner');
const topOf = async (page: Page) => Math.round((await headerOf(page).boundingBox())!.y);
const jumpTo = (page: Page, y: number) => page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), y);

test('the header stays in reach, in the colour of what is under it', async ({ page, isMobile }) => {
  for (const path of ['/', '/organizers', '/everything']) {
    await page.goto(path);
    await expect(headerOf(page).getByRole('link', { name: 'Kataar' })).toBeInViewport();
    const colour = () => headerOf(page).evaluate((element) => getComputedStyle(element).backgroundColor);
    const seen = new Set([await colour()]);
    const end = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    for (const part of [0.3, 0.45, 0.6, 0.8]) {
      // A phone brings it back on the way up
      await jumpTo(page, end * part);
      if (isMobile) {
        await expect.poll(() => topOf(page)).toBeLessThan(0);
        await jumpTo(page, end * part - 40);
      }
      await expect.poll(() => topOf(page)).toBe(0);
      const under = () =>
        page.evaluate(() => {
          const grounds = [...document.querySelectorAll('main > *, main > .hold > section')].filter((element) => {
            const { top, bottom } = element.getBoundingClientRect();
            return top <= 28 && bottom > 29 && getComputedStyle(element).backgroundColor !== 'rgba(0, 0, 0, 0)';
          });
          return getComputedStyle(grounds.at(-1)!).backgroundColor;
        });
      await expect.poll(async () => (await colour()) === (await under())).toBe(true);
      seen.add(await colour());
    }
    expect(seen.size, path).toBeGreaterThan(1);
  }
});

test('the header says where somebody is, and what this side of the counter can do', async ({ page, isMobile }) => {
  await page.goto('/everything');
  await expect(headerOf(page).getByRole('link', { name: 'What you get' })).toHaveAttribute('aria-current', 'page');
  await expect(headerOf(page).getByRole('link', { name: 'Find an event' })).toBeVisible();
  if (!isMobile) {
    await headerOf(page).getByRole('link', { name: 'Sell tickets' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Sell your tickets. Keep your crowd.' })).toBeVisible();
    await expect(headerOf(page).getByRole('link', { name: 'For buyers' })).toBeVisible();
    await expect(headerOf(page).getByRole('link', { name: 'Open your store' })).toBeVisible();
  }
});

test('every page ends in the same footer, and the queue at the edge does not cover it', async ({ page }) => {
  for (const path of ['/', '/organizers', '/everything', '/soon', '/no-such-page']) {
    await page.goto(path);
    const footer = page.getByRole('contentinfo');
    await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    const last = footer.getByText(/is Hindi for queue\. You've reached the end of this one\.$/);
    await expect(last).toBeInViewport();
    await expect(footer.getByText(/^Buyers pay a 3% booking fee, organizers 2% of each ticket, plus GST on both\./)).toBeVisible();
    for (const group of ['Going out', 'Putting on a show', 'Kataar']) await expect(footer.getByRole('navigation', { name: group, exact: true })).toBeVisible();
    const onTop = await last.evaluate((element) => {
      const { left, top, width, height } = element.getBoundingClientRect();
      return element.contains(document.elementFromPoint(left + width / 2, top + height / 2));
    });
    expect(onTop, path).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBeLessThanOrEqual(0);
  }
});

test('a press shows what happens when a ticket comes back, step by step', async ({ page }) => {
  await page.goto('/everything');
  const house = page.getByRole('region', { name: "Sold out isn't the last word." });
  await house.scrollIntoViewIfNeeded();
  await pressUntil(house.getByRole('button', { name: 'Tell me if tickets come back' }), house.getByText('We tell you if tickets come back'));
  await expect(house.locator('[data-stage]')).toHaveAttribute('data-stage', '3');
  await house.getByRole('button', { name: 'Start over' }).click();
  await expect(house.getByRole('button', { name: 'Tell me if tickets come back' })).toBeVisible();
});

test('the till adds up what the door sells, by the way it was paid', async ({ page }) => {
  await page.goto('/everything');
  const door = page.getByRole('region', { name: 'The door sells too.' });
  await door.evaluate((element) => element.scrollIntoView({ block: 'end' }));
  await expect(door.getByText('8 tickets')).toBeVisible();
  await expect(door.getByText('₹3,192')).toBeVisible();
  await expect(async () => {
    await door.getByText('Cash', { exact: true }).last().click({ timeout: 1_000 });
    await expect(door.getByRole('radio', { name: 'Cash' })).toBeChecked({ timeout: 1_000 });
  }).toPass();
  await door.getByRole('button', { name: 'Sell 1 ticket' }).click();
  await expect(door.getByText('9 tickets')).toBeVisible();
  await expect(door.getByText('₹3,591')).toBeVisible();
  await expect(door.getByText('3 tickets')).toBeVisible();
});

test('one press asks first, and then refunds the whole room', async ({ page }) => {
  await page.goto('/organizers');
  const room = page.getByRole('region', { name: 'One press refunds the whole room.' });
  const cancel = room.getByRole('button', { name: 'Cancel this event' });
  await room.scrollIntoViewIfNeeded();
  await pressUntil(cancel, room.getByText('This cannot be undone.'));
  await room.getByRole('button', { name: 'Keep it' }).click();
  await expect(room.getByText('This cannot be undone.')).toBeHidden();
  await expect(cancel).toBeFocused();
  await cancel.click();
  await room.getByRole('group', { name: 'Cancel Uncle Will Now Sing?' }).getByRole('button', { name: 'Cancel this event' }).click();
  await expect(room.getByText('All 240 refunded. That leaves Uncle.')).toBeVisible();
  await room.getByRole('button', { name: 'Start over' }).click();
  await expect(cancel).toBeVisible();
});

async function chooseInFinder(page: Page, field: string, option: string | RegExp, typed?: string) {
  const list = page.getByRole('listbox', { name: field });
  await pressUntil(page.getByRole('button', { name: field }), list);
  if (typed) await page.getByRole('searchbox').fill(typed);
  await list.getByRole('option', { name: option }).click();
}

test('a visitor closes the page, and the queue has gone on with their place in it', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: 'Hours in the queue. Place gone.' })).toBeVisible();
  await closeThePage(page);
  await page.keyboard.press('Escape');
  await expect(closed(page)).toBeHidden();
  const said = page.getByText(WELCOME_BACK);
  await expect(said).toBeVisible();
  const ahead = numberIn(await said.innerText());
  expect(ahead).toBeLessThan(400);

  // The tab says how far it is, and that it is no real queue
  await lookAway(page, true);
  await expect(page).toHaveTitle(/^Example queue: \d+ ahead$/);
  await lookAway(page, false);
  await expect(page).toHaveTitle(/^Kataar/);

  // The same place, and never one further back, after really closing it
  await page.reload();
  await expect.poll(async () => numberIn(await page.locator('[data-you]').innerText())).toBeLessThanOrEqual(ahead);
});

test('a closed page opens again by itself', async ({ page }) => {
  await page.goto('/');
  await closeThePage(page);
  await expect(closed(page)).toBeHidden();
  await expect(page.getByText(WELCOME_BACK)).toBeVisible();
});

test('for somebody who wants no movement, a closed page waits until they open it', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.clock.install();
  await page.goto('/');
  await closeThePage(page);
  await page.clock.runFor(10_000);
  await expect(closed(page)).toBeVisible();
  await closed(page).getByRole('button', { name: 'Open it again' }).click();
  await expect(closed(page)).toBeHidden();
});

test('refreshing keeps the place, and so does scrolling on and back', async ({ page }) => {
  await page.goto('/');
  await draw(page).scrollIntoViewIfNeeded();
  await expect(async () => {
    await draw(page).getByRole('button', { name: 'Refresh' }).click({ timeout: 1_000 });
    await expect(draw(page).getByText(/^Refreshed (once|\d times)\. Still 118\.$/)).toBeVisible({ timeout: 1_000 });
  }).toPass();
  const ahead = async () => numberIn(await page.locator('[data-you]').innerText());
  await expect.poll(ahead).toBeLessThanOrEqual(117);
  const before = await ahead();
  const turn = counter(page);
  await turn.evaluate((element) => element.scrollIntoView());
  await expect(turn).toBeInViewport({ ratio: 0.5 });
  await draw(page).evaluate((element) => element.scrollIntoView());
  await expect(draw(page)).toBeInViewport({ ratio: 0.5 });
  // It goes on while this test looks, and never back
  expect(await ahead()).toBeLessThanOrEqual(before);
  expect(await ahead()).toBeGreaterThanOrEqual(before - 15);
});

test('the arrow keys reach every pretend seat', async ({ page }) => {
  await page.goto('/');
  const seat = counter(page).getByRole('button', { name: /^Row C, seat 5/ });
  await expect(async () => {
    await seat.press('ArrowUp', { timeout: 1_000 });
    await expect(counter(page).getByRole('button', { name: /^Row B, seat 5/ })).toBeFocused({ timeout: 500 });
  }).toPass();
});

test('a visitor picks a pretend seat, pays for it and holds a ticket no screenshot can copy', async ({ page }) => {
  await page.goto('/');
  const hold = counter(page).getByRole('button', { name: 'Hold this seat' });
  const pay = counter(page).getByRole('button', { name: 'Pay with pretend money' });
  await counter(page).scrollIntoViewIfNeeded();
  // The made-up buyers may take a seat first, as real ones would
  await expect(async () => {
    if (!(await hold.isVisible())) await counter(page).locator('[data-state="free"]').first().click({ timeout: 1_000 });
    await hold.click({ timeout: 500 });
    await expect(pay).toBeVisible({ timeout: 500 });
  }).toPass();
  const [row, number] = /^Row ([A-E]), seat (\d)/.exec((await counter(page).locator('[data-state="mine"]').getAttribute('aria-label'))!)!.slice(1);
  await pay.click();
  await expect(counter(page).getByText(`Row ${row}, seat ${number} is yours.`)).toBeVisible();
  const ticket = page.getByRole('region', { name: 'This ticket never sits still.' });
  await expect(ticket.getByText(row!, { exact: true })).toBeVisible();
  await expect(ticket.getByText(number!, { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Take a screenshot' }).click();
  // The code may change by itself first
  const skip = page.getByRole('button', { name: 'Skip to the next code' });
  await expect(async () => {
    if (await skip.isVisible()) await skip.click({ timeout: 500 });
    await expect(page.getByText('Old code. Nice picture, though.')).toBeVisible({ timeout: 500 });
  }).toPass();
});

test('the name typed on the organizers’ page is on stage at its end', async ({ page }) => {
  await page.goto('/organizers');
  const name = page.getByRole('textbox', { name: 'Name your show' });
  // What is typed before the page listens is lost
  await expect(async () => {
    await name.fill('');
    await name.fill('Ghazal Under Stars');
    await expect(page.getByText('16 letters, 16 people waiting.')).toBeVisible({ timeout: 1_000 });
  }).toPass();
  await expect(page.locator('[data-last]').getByText('Ghazal Under Stars')).toBeAttached();
});

test('the switch of the waiting room makes a queue of the crowd', async ({ page }) => {
  await page.goto('/organizers');
  const room = page.getByRole('region', { name: 'Everyone at once? One switch.' });
  await expect(room.getByText('Off. Everyone chooses at the same time.')).toBeVisible();
  await expect(async () => {
    await room.getByRole('switch', { name: 'Waiting room' }).check({ timeout: 1_000 });
    await expect(room.getByText('On. 49 waiting, 5 choosing.')).toBeVisible({ timeout: 2_000 });
  }).toPass();
});

test('no page promises a price without a booking fee', async ({ page }) => {
  for (const path of ['/', '/organizers', '/everything']) {
    await page.goto(path);
    const words = await page.getByRole('main').innerText();
    expect(words).not.toMatch(/never on top|no booking fee|booking fee\s*₹0|the price you see|They pay ₹/i);
  }
});

/** What moves with the scroll, and what it belongs to. */
const SCENES = {
  '/': [
    ['.noon-street', '.clock .hand'],
    ['.frames', '.frame :is(.frame-poster, .frame-phone, .sits, .stamp, .goes-in)'],
    ['.programme', '.programme-curtain'],
    ['.draw', '.draw-paper'],
    ['.slot', '.slot-ticket'],
    ['.called-off', ':is(.called-off-mail, .called-off .stamp)'],
    ['.hindi', '.hindi-sign'],
    ['.next-street', '.next-you'],
  ],
  '/organizers': [
    ['.frames', '.frame :is(.frame-poster, .tag, .drawn, .frame-shared, .sits)'],
    ['.room-street', '.room-crowd'],
    ['.orders-file', '.orders-file td > svg'],
    ['.refunds', '.refunds .tag'],
    ['.house', '.curtain'],
  ],
  '/everything': [
    ['.crowd-two', '.crowd-two .crowd-back'],
    ['.price', ':is(.price-map, .price-slip)'],
    ['.sold-out', ':is(.sold-out .leaves, .sold-out-mail)'],
    ['.hill', ':is(.sun, .packs, .trek .label)'],
    ['#going .crowd', '#going :is(.crowd-back, .crowd-you)'],
    ['.window', '.window-people'],
    ['.early', '.early-sold'],
    ['.nights', '.nights > li'],
    ['.till-out', '.till-paper'],
  ],
} as const;
const STOPS = 8;

/** How everything that `selector` finds stands, as soon as it stands still. */
async function standing(page: Page, selector: string): Promise<string> {
  const look = () =>
    page.locator(selector).evaluateAll((all) =>
      all
        .map((element) => {
          const { transform, opacity, display } = getComputedStyle(element);
          const numbers = (transform.match(/-?[\d.]+(e-?\d+)?/g) ?? []).map((part) => Math.round(Number(part) * 10) / 10 + 0);
          return display === 'none' ? '' : `${numbers.join(' ')} ${Math.round(Number(opacity) * 10)}`;
        })
        .join('|'),
    );
  let [before, now, same] = ['', await look(), 0];
  while (same < 3) {
    await page.waitForTimeout(90);
    [before, now] = [now, await look()];
    same = before === now ? same + 1 : 0;
  }
  return now;
}

for (const [path, scenes] of Object.entries(SCENES)) {
  for (const [place, selector] of scenes) {
    test(`${path} moves ${place} with the scroll, and back with it`, async ({ page, isMobile }) => {
      test.skip(isMobile && selector.startsWith('.clock'), 'a phone has no room for the clock');
      await page.goto(path);
      const [from, to] = await page.locator(place).evaluate((element) => {
        const { top, bottom } = (element.closest('.hold') ?? element).getBoundingClientRect();
        const end = document.documentElement.scrollHeight - innerHeight;
        return [Math.max(0, top + scrollY - innerHeight), Math.min(end, bottom + scrollY)];
      });
      const stops = Array.from({ length: STOPS }, (_, i) => Math.round(from! + ((to! - from!) * i) / (STOPS - 1)));
      const at = async (y: number) => {
        await page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), y);
        return standing(page, selector);
      };
      const [down, up]: string[][] = [[], []];
      for (const y of stops) down!.push(await at(y));
      for (const y of stops.toReversed()) up!.unshift(await at(y));
      expect(up, 'on the way back').toEqual(down);
      // Not only there or not: on its way too
      expect(new Set(down).size).toBeGreaterThanOrEqual(3);
    });
  }
}

test('the ground stays on the screen while the scroll steps back from it, and the slider agrees', async ({ page }) => {
  await page.goto('/organizers');
  const ground = page.getByRole('region', { name: "Draw the room you've got." });
  const slider = ground.getByRole('slider', { name: 'How far back?' });
  const hold = page.locator('.hold', { has: ground });
  const [start, length] = await hold.evaluate((element) => {
    const { top, height } = element.getBoundingClientRect();
    return [top + scrollY, height - element.firstElementChild!.clientHeight];
  });
  expect(length).toBeGreaterThan(400);
  const scrollTo = (part: number) => page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), start! + 120 + (length! - 120) * part);
  const far = async () => Number(await slider.inputValue());
  await scrollTo(0.3);
  await expect.poll(far).toBeGreaterThan(100);
  await expect(ground.getByText(/^[\d,]+ seats in view$/)).toBeVisible();
  const [near, top] = [await far(), await ground.evaluate((element) => element.getBoundingClientRect().top)];
  await scrollTo(0.7);
  await expect.poll(far).toBeGreaterThan(near + 100);
  expect(await ground.evaluate((element) => element.getBoundingClientRect().top)).toBeCloseTo(top, 0);
  await scrollTo(1);
  await expect(ground.getByText('All 50,544 seats. Bring a microphone.')).toBeVisible();

  // The other way round: the slider takes the page along
  await slider.focus();
  await page.keyboard.press('Home');
  await expect(ground.getByText(/^\d\d seats in view$/)).toBeVisible();
  for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowRight');
  await expect.poll(far).toBe(50);
  await expect(ground).toBeInViewport({ ratio: 0.6 });
});

test('the load test sells with the scroll, and runs by itself when asked', async ({ page }) => {
  await page.goto('/organizers');
  const load = page.getByRole('region', { name: '500 seats. None sold twice.' });
  const sold = async () => numberIn(await load.getByText(/^\d+ of 500 sold/).innerText());
  const goTo = (part: number) =>
    load.evaluate((element, share) => {
      const { top, bottom } = (element.closest('.hold') ?? element).getBoundingClientRect();
      const [first, last] = [top + scrollY - innerHeight * 0.7, Math.max(top + scrollY, bottom + scrollY - innerHeight)];
      window.scrollTo({ top: first + (last - first) * share, behavior: 'instant' });
    }, part);
  await goTo(0);
  await expect.poll(sold).toBe(0);
  await goTo(0.7);
  await expect.poll(sold).toBeGreaterThan(0);
  await page.waitForTimeout(600);
  // It waits there with the scroll
  const partly = await sold();
  expect(partly).toBeLessThan(500);
  await page.waitForTimeout(400);
  expect(await sold()).toBe(partly);
  await goTo(1);
  await expect(load.getByText('500 of 500 sold. 0 sold twice.')).toBeVisible();
  await load.getByRole('button', { name: 'Run it again' }).click();
  await expect.poll(sold).toBeLessThan(500);
  await expect(load.getByText('500 of 500 sold. 0 sold twice.')).toBeVisible();
});

test('the queue goes on while a visitor scrolls on, and never back', async ({ page }) => {
  await page.goto('/');
  const ahead = async () => numberIn(await page.locator('[data-you]').innerText());
  const before = await ahead();
  const height = page.viewportSize()!.height;
  for (let i = 1; i <= 4; i++) {
    await page.evaluate((y) => scrollTo(0, y), i * 0.18 * height);
    await page.waitForTimeout(400);
  }
  await expect.poll(ahead).toBeLessThanOrEqual(before - 3);
  const further = await ahead();
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(400);
  expect(await ahead()).toBeLessThanOrEqual(further);
});

test.describe('a mouse wheel', () => {
  test.skip(({ isMobile }) => isMobile, 'A phone has none');
  test('makes the page glide', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.mouse.move(700, 700);
    // Where the page is in each frame after one notch
    const gliding = page.evaluate(
      () =>
        new Promise<number[]>((resolve) => {
          const seen: number[] = [];
          const look = () => {
            if (scrollY !== (seen.at(-1) ?? 0)) seen.push(scrollY);
            requestAnimationFrame(look);
          };
          look();
          setTimeout(() => resolve(seen), 2_000);
        }),
    );
    await page.mouse.wheel(0, 200);
    const places = await gliding;
    expect(places.length).toBeGreaterThan(12);
    expect(places).toEqual(places.toSorted((a, b) => a - b));
    expect(places.at(-1)).toBeCloseTo(200, -1);
  });

  test('scrolls an open list, and not the page behind it', async ({ page }) => {
    // So low that the page has to make room for the list first
    await page.setViewportSize({ width: 1280, height: 640 });
    await page.goto('/');
    const list = page.getByRole('listbox', { name: 'Which city?' });
    await pressUntil(page.getByRole('button', { name: 'Which city?' }), list);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
    await page.waitForTimeout(700);
    const before = await page.evaluate(() => scrollY);
    const { x, y, width, height } = (await list.boundingBox())!;
    expect(y + height).toBeLessThanOrEqual(640);
    await page.mouse.move(x + width / 2, y + height / 2);
    await page.mouse.wheel(0, 150);
    await expect.poll(() => list.evaluate((element) => element.scrollTop)).toBeGreaterThan(50);
    expect(await page.evaluate(() => scrollY)).toBe(before);
  });
});

test.describe('without a script', () => {
  test.use({ javaScriptEnabled: false });
  for (const path of ['/', '/organizers', '/everything']) {
    test(`${path} stands there complete, and holds nobody up`, async ({ page }) => {
      await page.goto(path);
      for (const hold of await page.locator('.hold').all()) {
        const [box, inside] = [await hold.boundingBox(), await hold.locator('section').boundingBox()];
        expect(box!.height).toBeCloseTo(inside!.height, 0);
      }
      for (const hidden of await page.locator(':is(.draw-paper, .frame-poster, .stamp, .label:not([class*="opacity-"]), .mail, .early-new, .refunds .tag, .slot-ticket, .hindi-sign, [data-sold="true"] td > b)').all()) await expect(hidden).toHaveCSS('opacity', '1');
    });
  }
});

for (const [path, count] of [
  ['/', 8],
  ['/organizers', 7],
  ['/everything', 11],
] as const) {
  test(`${path} comes to rest wherever somebody jumps to`, async ({ page }) => {
    await page.goto(path);
    // The slabs under the queue are new ones with every step
    const strips = page.locator('.strip');
    // The page that shows everything has no queue at its edge: it is one from top to bottom
    const queues = (await strips.count()) > 0;
    expect(queues).toBe(path !== '/everything');
    await strips.evaluateAll(([strip]) => {
      if (!strip) return;
      new MutationObserver((changes) => {
        const steps = changes.filter(({ addedNodes }) => [...addedNodes].some((node) => (node as Element).matches('.strip-slabs'))).length;
        document.body.dataset.steps = String(Number(document.body.dataset.steps ?? 0) + steps);
      }).observe(strip, { childList: true });
    });
    const running = () => page.evaluate(() => document.getAnimations().filter(({ playState }) => playState === 'running').length);
    const sections = await page.getByRole('main').getByRole('region').all();
    expect(sections).toHaveLength(count);
    for (const section of sections) {
      await section.evaluate((element) => element.scrollIntoView());
      await expect(section).toBeInViewport({ ratio: 0.4 });
      await expect.poll(running).toBe(0);
    }
    if (!queues) return;
    const steps = Number(await page.evaluate(() => document.body.dataset.steps));
    expect(steps).toBeGreaterThan(0);
    // Three more: the place out of the tab, the first one to go in, and one to spare
    expect(steps).toBeLessThanOrEqual(sections.length + 3);
  });

  test(`${path} says everything without movement, and fits a small phone`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 360, height: 640 });
    await page.goto(path);
    for (const heading of await page.getByRole('heading').all()) {
      await heading.scrollIntoViewIfNeeded();
      await expect(heading).toBeInViewport();
      expect(await heading.evaluate((element) => element.scrollWidth - element.clientWidth)).toBe(0);
    }
    // Nothing is held, and nothing has been moved
    await expect(page.locator('main [style*="transform"], main g[transform^="matrix"]')).toHaveCount(0);
    expect(await page.locator('.hold').evaluateAll((all) => all.filter((hold) => hold.clientHeight > hold.firstElementChild!.clientHeight + 1).length)).toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  });
}
