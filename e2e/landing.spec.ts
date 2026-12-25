import { expect, type Page, test } from '@playwright/test';

const WELCOME_BACK = /^Welcome back\. \d+ ahead\. Place kept\.$/;
const numberIn = (text: string) => Number(/\d[\d,]*/.exec(text)![0].replaceAll(',', ''));
const draw = (page: Page) => page.getByRole('region', { name: 'Refresh all you like.' });
const closed = (page: Page) => page.getByRole('dialog', { name: 'Page closed' });
/** The first press may come before the page listens. */
const closeThePage = (page: Page) =>
  expect(async () => {
    await draw(page).getByRole('button', { name: 'Close the page' }).click({ timeout: 1_000 });
    await expect(closed(page)).toBeVisible({ timeout: 1_000 });
  }).toPass();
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
  await expect(page.getByRole('heading', { level: 1, name: 'Doors open soon.' })).toBeVisible();
  await page.getByRole('link', { name: 'Back to the queue' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Hours in the queue. Place gone.' })).toBeVisible();
});

test('every link leads somewhere', async ({ page, request }) => {
  for (const path of ['/', '/organizers', '/soon', '/no-such-page']) {
    await page.goto(path);
    const links = await page.locator('a[href^="/"]').evaluateAll((found) => [...new Set(found.map((link) => link.getAttribute('href')!))]);
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) expect((await request.get(link)).status(), link).toBe(200);
  }
});

async function chooseInFinder(page: Page, field: string, option: string | RegExp, typed?: string) {
  const list = page.getByRole('listbox', { name: field });
  await expect(async () => {
    await page.getByRole('button', { name: field }).click({ timeout: 1_000 });
    await expect(list).toBeVisible({ timeout: 1_000 });
  }).toPass();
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
  for (const path of ['/', '/organizers']) {
    await page.goto(path);
    const words = await page.getByRole('main').innerText();
    expect(words).not.toMatch(/never on top|no booking fee|booking fee\s*₹0|the price you see|They pay ₹/i);
  }
});

for (const [path, count] of [
  ['/', 8],
  ['/organizers', 7],
] as const) {
  test(`${path} takes one step for each section, and then comes to rest`, async ({ page }) => {
    await page.goto(path);
    // The slabs under the queue are new ones with every step
    await page.locator('.strip').evaluate((strip) => {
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
    const steps = Number(await page.evaluate(() => document.body.dataset.steps));
    expect(steps).toBeGreaterThan(0);
    // Three more: the place out of the tab, the first one to go in, and one to spare
    expect(steps).toBeLessThanOrEqual(sections.length + 3);
  });

  test(`${path} says everything without movement, and fits a small phone`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 360, height: 640 });
    await page.goto(path);
    for (const heading of await page.getByRole('main').getByRole('heading').all()) {
      await heading.scrollIntoViewIfNeeded();
      await expect(heading).toBeInViewport();
      expect(await heading.evaluate((element) => element.scrollWidth - element.clientWidth)).toBe(0);
    }
    await expect(page.locator('[data-scene]:not([data-scene="rest"])')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  });
}
