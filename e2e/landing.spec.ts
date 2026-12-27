import { expect, type Locator, type Page, test } from '@playwright/test';

const readNumber = (text: string) => Number(/\d[\d,]*/.exec(text)![0].replaceAll(',', ''));
/** The first press may come before the page listens. Never again once it worked: what it opens may cover the button. */
const pressUntil = (button: Locator, seen: Locator) =>
  expect(async () => {
    if (!(await seen.isVisible())) {
      await button.click({ timeout: 1_000 });
    }
    await expect(seen).toBeVisible({ timeout: 1_000 });
  }).toPass();
const headerOf = (page: Page) => page.getByRole('banner');
const jumpTo = (page: Page, y: number) =>
  page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), y);
const seatPicker = (page: Page) => page.getByRole('region', { name: 'Where would you sit?' });

const chooseInSearch = async (
  page: Page,
  field: string,
  option: string | RegExp,
  typed?: string,
) => {
  const list = page.getByRole('listbox', { name: field });
  await pressUntil(page.getByRole('button', { name: field }), list);
  if (typed) {
    await page.getByRole('searchbox').fill(typed);
  }
  await list.getByRole('option', { name: option }).click();
  // It slides away
  await expect(list).toBeHidden();
};

const PAGES = ['/', '/organizers', '/everything', '/help', '/soon', '/no-such-page'];

test('a visitor says what and where, and is told while there is no app that would know it', async ({
  page,
}) => {
  await page.goto('/');
  await chooseInSearch(page, 'What kind?', 'Comedy');
  await expect(page.getByRole('button', { name: 'What kind?' })).toContainText('Comedy');
  // By the name people say, not only by the one on the map
  await chooseInSearch(page, 'Which city?', /^Bengaluru/, 'bangalore');
  await expect(page.getByRole('button', { name: 'Which city?' })).toContainText('Bengaluru');
  await page.locator('.event-search').getByRole('link', { name: 'Find an event' }).click();
  await page.waitForURL('**/soon');
  await expect(page.getByRole('heading', { level: 1, name: "You're early." })).toBeVisible();
  await page.getByRole('link', { name: 'See what you get' }).click();
  await expect(
    page.getByRole('heading', { level: 1, name: 'What you get, in one queue.' }),
  ).toBeVisible();
});

test('every link leads somewhere', async ({ page, request }) => {
  for (const path of PAGES) {
    await page.goto(path);
    const links = await page
      .locator('a[href^="/"]')
      .evaluateAll((found) => [...new Set(found.map((link) => link.getAttribute('href')!))]);
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect((await request.get(link)).status(), link).toBe(200);
    }
  }
});

test('every link to a part of a page finds that part', async ({ page }) => {
  const parts = new Set<string>();
  for (const path of PAGES) {
    await page.goto(path);
    for (const link of await page
      .locator('a[href*="#"]')
      .evaluateAll((found) =>
        found.map((one) => (one as HTMLAnchorElement).pathname + (one as HTMLAnchorElement).hash),
      )) {
      parts.add(link);
    }
  }
  expect([...parts]).toEqual(
    expect.arrayContaining([
      '/everything#going',
      '/help#contact',
      '/help#buying',
      '/help#changes',
      '/help#selling',
    ]),
  );
  for (const part of parts) {
    const [path, id] = part.split('#');
    await page.goto(path!);
    await expect(page.locator(`[id="${id}"]`), part).toHaveCount(1);
  }
});

const readQueue = (page: Page, isFilteredOut: boolean) =>
  page
    .locator(`.show-finder .shows > [data-filtered-out="${isFilteredOut}"]`)
    .evaluateAll((shows) =>
      shows.map((show) => ({
        place: Number((show as HTMLElement).style.getPropertyValue('--place')),
        name: show.querySelector('p')!.textContent!.split(',')[0]!,
      })),
    );
const switchOn = async (page: Page, name: string) => {
  const filter = page.getByRole('switch', { name });
  await expect(async () => {
    await filter.setChecked(true, { timeout: 1_000 });
    await expect(page.getByText('9 examples, the soonest in front.')).toBeHidden({ timeout: 500 });
  }).toPass();
};

const areaOf = async (part: Locator) => {
  const { width, height } = (await part.boundingBox())!;
  return width * height;
};

test('the first screen is one message, one button and one small poster', async ({ page }) => {
  await page.goto('/');
  const screen = page.locator('.first-screen');
  const title = screen.getByRole('heading', {
    level: 1,
    name: 'Find the shows nobody told you about.',
  });
  const poster = screen.locator('.poster');
  for (const part of [
    title,
    screen.getByText(
      'Kataar is a ticket site. The shows stand in a queue, big or small, and the soonest goes first.',
    ),
    screen.getByText('Not open yet. The shows are examples.'),
    poster,
  ]) {
    await expect(part).toBeInViewport({ ratio: 0.95 });
  }
  await expect(screen.getByRole('link')).toHaveCount(1);
  await expect(screen.getByRole('link', { name: 'Find an event' })).toBeInViewport({ ratio: 1 });
  expect(await areaOf(poster)).toBeLessThan((await areaOf(title)) / 2);
});

test('the header says one thing on the first screen, and the rest below it', async ({ page }) => {
  await page.goto('/');
  const links = headerOf(page).getByRole('navigation', { name: 'Main' }).getByRole('link');
  await expect(links).toHaveText(['Sell tickets']);
  await expect(links).toBeVisible();
  const below = await page
    .locator('.show-finder')
    .evaluate((next) => next.getBoundingClientRect().top);
  await jumpTo(page, below + 100);
  await jumpTo(page, below + 40);
  await expect(headerOf(page).getByRole('link', { name: 'Find an event' })).toBeVisible();
  await expect(headerOf(page).getByRole('link', { name: 'What you get' })).toBeVisible();
  await jumpTo(page, 0);
  await expect(links).toHaveText(['Sell tickets']);
});

test('a visitor asks for less, and whoever stays closes up without overtaking', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.getByRole('region', { name: "Only the ones you'd go to." })).toBeVisible();
  const everybody = (await readQueue(page, false)).map(({ name }) => name);
  expect(everybody).toHaveLength(9);
  await switchOn(page, 'This weekend');
  await expect(page.getByText('3 of 9 stay, the soonest in front.')).toBeVisible();
  await expect(page.getByText('Not this weekend')).toBeAttached();
  const stay = await readQueue(page, false);
  expect(stay.map(({ name }) => name)).toEqual(everybody.slice(0, 3));
  expect(stay.map(({ place }) => place)).toEqual([0, 1, 2]);
  expect(await readQueue(page, true)).toHaveLength(6);
  await page.getByRole('switch', { name: 'For children' }).check();
  await expect(page.getByText('One left. That settles it.')).toBeVisible();
  await page.getByRole('switch', { name: 'For children' }).uncheck();
  await page.getByRole('switch', { name: 'This weekend' }).uncheck();
  expect((await readQueue(page, false)).map(({ name }) => name)).toEqual(everybody);
});

test('in front of the queue is a whole show: poster, city, price and date', async ({ page }) => {
  await page.goto('/');
  await page.locator('.show-finder').evaluate((element) => element.scrollIntoView());
  const first = page.locator('.show-finder .shows > :first-child');
  for (const part of ['.poster', '.price-strip', '.show-date']) {
    await expect(first.locator(part)).toBeInViewport({ ratio: 0.9 });
  }
  await expect(page.getByText(/^These shows are examples/)).toBeInViewport({
    ratio: 1,
  });
});

test('no money moves a show', async ({ page }) => {
  for (const [path, title, answer] of [
    ['/', "Money can't jump this queue.", 'No, thank you. Nobody moved.'],
    [
      '/organizers',
      'The stadium waits its turn.',
      "No, thank you. Mummy, I'm On Stage stays in front.",
    ],
  ] as const) {
    await page.goto(path);
    const queue = page.getByRole('region', { name: title });
    await queue
      .locator('.queue')
      .evaluate((element) => element.scrollIntoView({ block: 'end', behavior: 'instant' }));
    const places = () =>
      queue
        .locator('.shows > li')
        .evaluateAll((shows) => shows.map((show) => Math.round(show.getBoundingClientRect().left)));
    const before = await places();
    const rows = queue.locator('.money > [data-fallen="true"]');
    await pressUntil(
      queue.getByRole('button', { name: 'Pay ₹50,000 to go first' }),
      queue.getByText(answer),
    );
    await expect(rows).toHaveCount(1);
    await queue.getByRole('button', { name: 'Pay ₹5 lakh to go first' }).click();
    await queue.getByRole('button', { name: 'Pay ₹1 crore to go first' }).click();
    await expect(rows).toHaveCount(11);
    expect(await places()).toEqual(before);
    await queue.getByRole('button', { name: 'Take it back' }).click();
    await expect(rows).toHaveCount(0);
  }
});

/** Scrolls to a moment of the scene, a part of it from 0 to 1. */
const playStage = (page: Page, moment: number) =>
  page.locator('.event-kinds').evaluate((stage, part) => {
    const scene = stage.parentElement!.getBoundingClientRect();
    const isPinned = getComputedStyle(stage).position === 'sticky';
    const start = isPinned
      ? scene.top - Number.parseFloat(getComputedStyle(stage).top)
      : scene.top - innerHeight * 0.6;
    const end = isPinned ? scene.bottom - innerHeight : scene.top;
    scrollTo({ top: scrollY + start + (end - start) * part, behavior: 'instant' });
  }, moment);

test('the curtain hangs over the words, and the scroll opens it', async ({ page, isMobile }) => {
  await page.goto('/');
  /** The part of the letters that somebody could press, and so see. */
  const inSight = () =>
    page.locator('.event-kinds-words a').evaluateAll((words) => {
      const seen = words.flatMap((word) => {
        const { left, top, width, height } = word.getBoundingClientRect();
        return [0.1, 0.35, 0.6, 0.85].map((part) =>
          word.contains(document.elementFromPoint(left + width * part, top + height / 2)),
        );
      });
      return seen.filter(Boolean).length / seen.length;
    });
  const stage = page.locator('.event-kinds');
  // Its lower edge at the lower edge of the screen: all of it is there, or on a phone as much as fits
  await stage.evaluate(
    (element, phone) =>
      scrollTo({
        top: element.getBoundingClientRect().top + scrollY - (phone ? innerHeight * 0.62 : 200),
        behavior: 'instant',
      }),
    isMobile,
  );
  await expect.poll(inSight).toBe(0);
  await playStage(page, 1);
  await expect.poll(inSight).toBe(1);
});

test('then each of five words has the light to itself, and at the end they share it', async ({
  page,
}) => {
  await page.goto('/');
  const words = page.locator('.event-kinds-words a');
  const lit = () =>
    words.evaluateAll((all) =>
      all
        .filter((word) => getComputedStyle(word.firstElementChild!).opacity === '1')
        .map((word) => word.getAttribute('aria-label')),
    );
  for (const [moment, kinds] of [
    [0.42, ['Comedy']],
    [0.53, ['Theatre']],
    [0.63, ['Music']],
    [0.74, ['Festivals']],
    [0.85, ['Outdoors']],
    [1, ['Comedy', 'Theatre', 'Music', 'Festivals', 'Outdoors']],
  ] as const) {
    await playStage(page, moment);
    await expect.poll(lit).toEqual(kinds);
  }
});

/** Between a word on the ticket and the arrow of its field. */
const roomBesideWord = (field: Locator) =>
  field.evaluate((button) => {
    const lines = [...button.querySelectorAll('text')];
    const wordRight = Math.max(...lines.map((line) => line.getBoundingClientRect().right));
    const arrow = Number.parseFloat(getComputedStyle(button, '::before').width);
    return button.getBoundingClientRect().right - arrow - wordRight;
  });

test('every kind has a print of its own on the ticket, and every name fits', async ({ page }) => {
  await page.goto('/');
  const kindField = page.getByRole('button', { name: 'What kind?' });
  await pressUntil(kindField, page.getByRole('listbox', { name: 'What kind?' }));
  const kinds = (await page.getByRole('option').allInnerTexts()).slice(1);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('listbox')).toBeHidden();
  expect(kinds).toHaveLength(12);
  const prints = new Set<string>();
  for (const kind of kinds) {
    await chooseInSearch(page, 'What kind?', kind);
    await expect(kindField.locator('text')).toHaveText(kind.toUpperCase());
    expect(await roomBesideWord(kindField), kind).toBeGreaterThan(4);
    prints.add(await kindField.locator('pattern').innerHTML());
  }
  expect(prints.size).toBe(12);

  const cityField = page.getByRole('button', { name: 'Which city?' });
  for (const [city, lines] of [
    ['Goa', ['GOA']],
    ['Thiruvananthapuram', ['THIRUVANANTHAPURAM']],
    ['Chhatrapati Sambhajinagar', ['CHHATRAPATI', 'SAMBHAJINAGAR']],
  ] as const) {
    await chooseInSearch(page, 'Which city?', new RegExp(`^${city}`), city);
    await expect(cityField.locator('text')).toHaveText([...lines]);
    expect(await roomBesideWord(cityField), city).toBeGreaterThan(4);
  }
});

test('somebody with a keyboard is not left behind the curtain', async ({ page, isMobile }) => {
  test.skip(isMobile, 'A phone has no keyboard');
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await page.getByRole('switch', { name: 'For children' }).focus();
  await page.keyboard.press('Tab');
  const comedy = page.getByRole('link', { name: 'Comedy' });
  for (
    let i = 0;
    i < 3 && !(await comedy.evaluate((link) => link === document.activeElement));
    i++
  ) {
    await page.keyboard.press('Tab');
  }
  await expect(comedy).toBeFocused();
  await expect
    .poll(() =>
      comedy.evaluate((link) => {
        const { left, top, width, height } = link.getBoundingClientRect();
        return link.contains(document.elementFromPoint(left + width / 4, top + height / 2));
      }),
    )
    .toBe(true);
});

test('help answers in the open, and says how to reach somebody', async ({ page }) => {
  await page.goto('/help');
  const contact = page.getByRole('region', { name: 'Write to a person' });
  await expect(contact).toBeInViewport();
  await expect(
    contact.getByText(/^Our email address will stand here before the first ticket is sold\./),
  ).toBeVisible();
  await expect(contact.getByRole('link', { name: /GitHub/ })).toHaveAttribute(
    'href',
    'https://github.com/adityapandey78/kataar/issues',
  );
  await page
    .getByRole('navigation', { name: 'Questions' })
    .getByRole('link', { name: 'When plans change' })
    .click();
  await expect(page).toHaveURL(/#changes$/);
  await expect(page.getByRole('heading', { name: 'When plans change' })).toBeInViewport();
  await expect(
    page.getByText(/^Everything you paid online, booking fee included\./),
  ).toBeInViewport();
});

const topOf = async (page: Page) => Math.round((await headerOf(page).boundingBox())!.y);

test('the header stays in reach, in the colour of what is under it', async ({ page, isMobile }) => {
  for (const path of ['/', '/organizers', '/everything']) {
    await page.goto(path);
    await expect(headerOf(page).getByRole('link', { name: 'Kataar' })).toBeInViewport();
    const colour = () =>
      headerOf(page).evaluate((element) => getComputedStyle(element).backgroundColor);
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
          const grounds = [
            ...document.querySelectorAll('main > *, main > .pinned > section'),
          ].filter((element) => {
            const { top, bottom } = element.getBoundingClientRect();
            // A pinned section begins where the header ends, and hides the ground of its `.pinned`
            const headerLine = element.parentElement!.matches('.pinned') ? 56 : 28;
            return (
              top <= headerLine &&
              bottom > 29 &&
              getComputedStyle(element).backgroundColor !== 'rgba(0, 0, 0, 0)'
            );
          });
          return getComputedStyle(grounds.at(-1)!).backgroundColor;
        });
      await expect.poll(async () => (await colour()) === (await under())).toBe(true);
      seen.add(await colour());
    }
    expect(seen.size, path).toBeGreaterThan(1);
  }
});

test('the header says where somebody is, and what this side of the counter can do', async ({
  page,
  isMobile,
}) => {
  await page.goto('/everything');
  await expect(headerOf(page).getByRole('link', { name: 'What you get' })).toHaveAttribute(
    'aria-current',
    'page',
  );
  await expect(headerOf(page).getByRole('link', { name: 'Find an event' })).toBeVisible();
  if (!isMobile) {
    await headerOf(page).getByRole('link', { name: 'Sell tickets' }).click();
    await expect(
      page.getByRole('heading', { level: 1, name: 'Sell your tickets. Keep your crowd.' }),
    ).toBeVisible();
    await expect(headerOf(page).getByRole('link', { name: 'For buyers' })).toBeVisible();
    await expect(headerOf(page).getByRole('link', { name: 'Open your store' })).toBeVisible();
  }
});

test('every page ends in the same footer, without small print', async ({ page }) => {
  for (const path of PAGES) {
    await page.goto(path);
    const footer = page.getByRole('contentinfo');
    await page.evaluate(() =>
      scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }),
    );
    await expect(footer.getByText('Kataar 2026. Not open yet.')).toBeInViewport();
    for (const group of ['Going out', 'Putting on a show', 'Kataar']) {
      await expect(footer.getByRole('navigation', { name: group, exact: true })).toBeVisible();
    }
    await expect(footer.getByRole('link', { name: 'Contact' })).toHaveAttribute(
      'href',
      '/help#contact',
    );
    await expect(footer).not.toContainText('GST');
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
      path,
    ).toBeLessThanOrEqual(0);
  }
});

test('a press shows what happens when a ticket comes back, step by step', async ({ page }) => {
  await page.goto('/everything');
  const house = page.getByRole('region', { name: "Sold out isn't the last word." });
  await house.scrollIntoViewIfNeeded();
  await pressUntil(
    house.getByRole('button', { name: 'Tell me if tickets come back' }),
    house.getByText('We tell you if tickets come back'),
  );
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
  await room
    .getByRole('group', { name: 'Cancel Uncle Will Now Sing?' })
    .getByRole('button', { name: 'Cancel this event' })
    .click();
  await expect(room.getByText('All 240 refunded. That leaves Uncle.')).toBeVisible();
  await room.getByRole('button', { name: 'Start over' }).click();
  await expect(cancel).toBeVisible();
});

test('the arrow keys reach every pretend seat', async ({ page }) => {
  await page.goto('/');
  const seat = seatPicker(page).getByRole('button', { name: /^Row C, seat 5/ });
  await expect(async () => {
    await seat.press('ArrowUp', { timeout: 1_000 });
    await expect(seatPicker(page).getByRole('button', { name: /^Row B, seat 5/ })).toBeFocused({
      timeout: 500,
    });
  }).toPass();
});

test('a visitor holds a pretend seat and pays for it', async ({ page }) => {
  await page.goto('/');
  const hold = seatPicker(page).getByRole('button', { name: 'Hold this seat' });
  const pay = seatPicker(page).getByRole('button', { name: 'Pay with pretend money' });
  await seatPicker(page).scrollIntoViewIfNeeded();
  // The made-up buyers may take a seat first, as real ones would
  await expect(async () => {
    if (await pay.isVisible()) {
      return;
    }
    if (!(await hold.isVisible())) {
      await seatPicker(page).locator('[data-state="free"]').first().click({ timeout: 1_000 });
    }
    await hold.click({ timeout: 500 });
    await expect(pay).toBeVisible({ timeout: 500 });
  }).toPass();
  const [row, number] = /^Row ([A-E]), seat (\d)/
    .exec((await seatPicker(page).locator('[data-state="visitors"]').getAttribute('aria-label'))!)!
    .slice(1);
  await pay.click();
  await expect(seatPicker(page).getByText(`Row ${row}, seat ${number} is yours.`)).toBeVisible();
});

test('the name typed on the organizers’ page is on stage at its end', async ({ page }) => {
  await page.goto('/organizers');
  const name = page.getByRole('textbox', { name: 'Name your show' });
  // What is typed before the page listens is lost
  await expect(async () => {
    await name.fill('');
    await name.fill('Ghazal Under Stars');
    await expect(page.getByText("Your poster. Same size as the stadium's.")).toBeVisible({
      timeout: 1_000,
    });
  }).toPass();
  await expect(page.locator('.name-your-show .show-visitors')).toContainText('Ghazal Under Stars');
  await expect(page.locator('.pay-to-go-first .show-visitors')).toContainText('Ghazal Under Stars');
  await expect(
    page.getByRole('region', { name: 'Be our opening act.' }).getByText('Ghazal Under Stars'),
  ).toBeAttached();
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
  for (const path of ['/', '/organizers', '/everything', '/help']) {
    await page.goto(path);
    const words = await page.getByRole('main').innerText();
    expect(words).not.toMatch(
      /never on top|no booking fee|booking fee\s*₹0|the price you see|They pay ₹/i,
    );
  }
});

/** What moves with the scroll, and what it belongs to. */
const SCENES = {
  '/': [
    ['.first-screen', '.poster-bringer'],
    ['.show-finder', '.show-finder :is(.poster-holder, .queue-track)'],
    ['.pay-to-go-first .queue', '.pay-to-go-first .poster-holder'],
    ['.frames', '.frame :is(.frame-poster, .frame-phone, .sitter, .stamp, .walks-in)'],
    ['.event-kinds', ':is(.curtain-cloths, .event-kinds-words svg, .stage-audience svg)'],
    ['.cancelled-show', ':is(.cancelled-show-email, .cancelled-show .stamp)'],
    ['.hindi-name', '.hindi-letter'],
    ['.closing-scene-street', '.closing-scene-visitor'],
  ],
  '/organizers': [
    ['.pay-to-go-first .queue', '.pay-to-go-first .poster-holder'],
    ['.frames', '.frame :is(.frame-poster, .tag, .appearing, .frame-shared, .sitter)'],
    ['.waiting-room-street', '.waiting-room-crowd'],
    ['.buyer-emails-list', '.buyer-emails-list td > svg'],
    ['.refund-everyone', '.refund-everyone .tag'],
    ['.audience', '.stage-curtain'],
  ],
  '/everything': [
    ['.crowd-two', '.crowd-two .crowd-back'],
    ['.one-price', ':is(.one-price-map, .one-price-slip)'],
    ['.sold-out', ':is(.sold-out .leaving, .sold-out-email)'],
    ['.trek-hill', ':is(.trek-sun, .packed-thing, .trek .scene-label)'],
    ['#going .crowd', '#going :is(.crowd-back, .crowd-visitor)'],
    ['.counter-window', '.counter-guests'],
    ['.early-bird', '.early-sold'],
    ['.nights', '.nights > li'],
    ['.till-slot', '.till-ticket'],
  ],
} as const;
const STOPS = 8;

/** How everything stands that `selector` finds. */
const readWhenStill = async (page: Page, selector: string): Promise<string> => {
  const look = () =>
    page.locator(selector).evaluateAll((all) =>
      all
        .map((element) => {
          const { transform, opacity, display } = getComputedStyle(element);
          // The curtain changes its shape
          const numbers = (
            `${new DOMMatrix(transform)} ${element.getAttribute('d') ?? ''}`.match(
              /-?[\d.]+(e-?\d+)?/g,
            ) ?? []
          ).map((part) => Math.round(Number(part) * 10) / 10 + 0);
          return display === 'none'
            ? ''
            : `${numbers.join(' ')} ${Math.round(Number(opacity) * 10)}`;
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
};

for (const [path, scenes] of Object.entries(SCENES)) {
  for (const [place, selector] of scenes) {
    test(`${path} moves ${place} with the scroll, and back with it`, async ({ page }) => {
      await page.goto(path);
      const [from, to] = await page.locator(place).evaluate((element) => {
        const { top, bottom } = (element.closest('.pinned') ?? element).getBoundingClientRect();
        const end = document.documentElement.scrollHeight - innerHeight;
        return [Math.max(0, top + scrollY - innerHeight), Math.min(end, bottom + scrollY)];
      });
      const stops = Array.from({ length: STOPS }, (_, i) =>
        Math.round(from! + ((to! - from!) * i) / (STOPS - 1)),
      );
      const at = async (y: number) => {
        await page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), y);
        return readWhenStill(page, selector);
      };
      const [down, up]: string[][] = [[], []];
      for (const y of stops) {
        down!.push(await at(y));
      }
      for (const y of stops.toReversed()) {
        up!.unshift(await at(y));
      }
      expect(up, 'on the way back').toEqual(down);
      // Not only there or not: on its way too
      expect(new Set(down).size).toBeGreaterThanOrEqual(3);
    });
  }
}

test('the stadium stays on the screen while the scroll steps back from it, and the slider agrees', async ({
  page,
}) => {
  await page.goto('/organizers');
  const stadium = page.getByRole('region', { name: "Draw the room you've got." });
  const slider = stadium.getByRole('slider', { name: 'How far back?' });
  const pinned = page.locator('.pinned', { has: stadium });
  const [start, length] = await pinned.evaluate((element) => {
    const { top, height } = element.getBoundingClientRect();
    return [top + scrollY, height - element.firstElementChild!.clientHeight];
  });
  expect(length).toBeGreaterThan(400);
  const scrollTo = (part: number) =>
    page.evaluate(
      (top) => window.scrollTo({ top, behavior: 'instant' }),
      start! + 120 + (length! - 120) * part,
    );
  const far = async () => Number(await slider.inputValue());
  await scrollTo(0.3);
  await expect.poll(far).toBeGreaterThan(100);
  await expect(stadium.getByText(/^[\d,]+ seats in view$/)).toBeVisible();
  const [near, top] = [
    await far(),
    await stadium.evaluate((element) => element.getBoundingClientRect().top),
  ];
  await scrollTo(0.7);
  await expect.poll(far).toBeGreaterThan(near + 100);
  expect(await stadium.evaluate((element) => element.getBoundingClientRect().top)).toBeCloseTo(
    top,
    0,
  );
  await scrollTo(1);
  await expect(stadium.getByText('All 50,544 seats. Bring a microphone.')).toBeVisible();

  // The other way round: the slider takes the page along
  await slider.focus();
  await page.keyboard.press('Home');
  await expect(stadium.getByText(/^\d\d seats in view$/)).toBeVisible();
  for (let i = 0; i < 5; i++) {
    await page.keyboard.press('ArrowRight');
  }
  await expect.poll(far).toBe(50);
  await expect(stadium).toBeInViewport({ ratio: 0.6 });
});

test('the load test sells with the scroll, and runs by itself when asked', async ({ page }) => {
  await page.goto('/organizers');
  const load = page.getByRole('region', { name: '500 seats. None sold twice.' });
  const sold = async () => readNumber(await load.getByText(/^\d+ of 500 sold/).innerText());
  const goTo = (part: number) =>
    load.evaluate((element, share) => {
      const { top, bottom } = (element.closest('.pinned') ?? element).getBoundingClientRect();
      const [first, last] = [
        top + scrollY - innerHeight * 0.7,
        Math.max(top + scrollY, bottom + scrollY - innerHeight),
      ];
      window.scrollTo({ top: first + (last - first) * share, behavior: 'instant' });
    }, part);
  await goTo(0);
  await expect.poll(sold).toBe(0);
  await goTo(0.5);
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
            if (scrollY !== (seen.at(-1) ?? 0)) {
              seen.push(scrollY);
            }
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
    const lowerEdge = () => list.evaluate((element) => element.getBoundingClientRect().bottom);
    await expect.poll(lowerEdge).toBeLessThanOrEqual(640);
    await page.waitForTimeout(700);
    const before = await page.evaluate(() => scrollY);
    const { x, y, width, height } = (await list.boundingBox())!;
    await page.mouse.move(x + width / 2, y + height / 2);
    await page.mouse.wheel(0, 150);
    await expect.poll(() => list.evaluate((element) => element.scrollTop)).toBeGreaterThan(50);
    expect(await page.evaluate(() => scrollY)).toBe(before);
  });
});

test('without movement the 500 seats keep their shape when the window grows', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 700, height: 500 });
  await page.goto('/organizers');
  const canvas = page.locator('.load-test canvas');
  await expect(canvas).toBeAttached();
  await page.waitForLoadState('networkidle');
  await page.setViewportSize({ width: 1600, height: 900 });
  const stretch = () =>
    canvas.evaluate(
      (picture: HTMLCanvasElement) =>
        picture.clientWidth / picture.width / (picture.clientHeight / picture.height),
    );
  await expect.poll(stretch).toBeCloseTo(1, 1);
});

test.describe('without a script', () => {
  test.use({ javaScriptEnabled: false });
  for (const path of ['/', '/organizers', '/everything']) {
    test(`${path} stands there complete, and holds nobody up`, async ({ page }) => {
      await page.goto(path);
      for (const pinned of await page.locator('.pinned').all()) {
        const [box, inside] = [
          await pinned.boundingBox(),
          await pinned.locator('section').boundingBox(),
        ];
        expect(box!.height).toBeCloseTo(inside!.height, 0);
      }
      for (const hidden of await page
        .locator(
          ':is(.poster-bringer .tag, .frame-poster, .stamp, .scene-label, .email-card, .full-price, .refund-everyone .tag, .hindi-letter, [data-sold="true"] td > b)',
        )
        .all()) {
        await expect(hidden).toHaveCSS('opacity', '1');
      }
    });
  }
});

for (const [path, count] of [
  ['/', 9],
  ['/organizers', 9],
  ['/everything', 11],
  ['/help', 6],
] as const) {
  test(`${path} comes to rest wherever somebody jumps to`, async ({ page }) => {
    await page.goto(path);
    const running = () =>
      page.evaluate(
        () => document.getAnimations().filter(({ playState }) => playState === 'running').length,
      );
    const sections = await page.getByRole('main').getByRole('region').all();
    expect(sections).toHaveLength(count);
    // Whatever a scene counts or says on the way, the page under the finger does not jump
    const heights = () =>
      page.locator('main section').evaluateAll((all) => all.map((section) => section.clientHeight));
    const before = await heights();
    for (const section of sections) {
      await section.evaluate((element) => element.scrollIntoView());
      await expect(section).toBeInViewport({ ratio: 0.4 });
      await expect.poll(running).toBe(0);
      expect(await heights()).toEqual(before);
    }
  });

  test(`${path} says everything without movement, and fits a small phone`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 360, height: 640 });
    await page.goto(path);
    for (const heading of await page.getByRole('heading').all()) {
      await heading.scrollIntoViewIfNeeded();
      await expect(heading).toBeInViewport();
      expect(await heading.evaluate((element) => element.scrollWidth - element.clientWidth)).toBe(
        0,
      );
    }
    // Nothing is held, and nothing has been moved
    await expect(
      page.locator('main [style*="transform"], main g[transform^="matrix"]'),
    ).toHaveCount(0);
    expect(
      await page
        .locator('.pinned')
        .evaluateAll(
          (all) =>
            all.filter((pinned) => pinned.clientHeight > pinned.firstElementChild!.clientHeight + 1)
              .length,
        ),
    ).toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  });
}
