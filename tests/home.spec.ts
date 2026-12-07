import { test, expect } from '@playwright/test';

// Stillwater homepage composition (Phase 4).

test('home has one headline and one main action in the hero', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Designing your Digital Presence.');
  const hero = page.locator('.home-hero');
  await expect(hero.getByRole('link')).toHaveCount(1);
  await expect(hero.getByRole('link', { name: 'Request a free assessment' })).toBeVisible();
});

test('sections the navigation points to exist', async ({ page }) => {
  await page.goto('/');
  for (const id of ['approach', 'services']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});

test('the four commitments are listed', async ({ page }) => {
  await page.goto('/');
  const list = page.locator('#ownership').getByRole('listitem');
  await expect(list.getByRole('heading', { level: 3 })).toHaveText([
    'You own it.',
    'You can edit it.',
    "You'll know the costs.",
    "It's written down.",
  ]);
});

test('Home leads with the lockup in the hero, not in the header bar (D74)', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.site-header .site-header__inner .wordmark')).toHaveCount(0);
  const lockup = page.locator('.home-hero .wordmark--xl');
  await expect(lockup).toBeVisible();
  await expect(lockup).toHaveText('second edition');
});

test('selected work stays hidden until permission is on file (D53)', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText(/selected work/i)).toHaveCount(0);
});

test('selecting a capability shows its glass object, and selecting it again clears it', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#services');
  const art = section.locator('.cap-art');
  const visibility = section.getByRole('button', { name: 'Visibility' });
  await expect(section.getByRole('button')).toHaveCount(6);
  await expect(visibility).toHaveAttribute('aria-pressed', 'false');

  await visibility.focus();
  await page.keyboard.press('Enter');
  await expect(visibility).toHaveAttribute('aria-pressed', 'true');
  await expect(art).toHaveAttribute('data-active', '3');
  const active = art.locator('.cap-art__object.is-active');
  await expect(active).toHaveCount(1);
  await expect(active).toHaveAttribute('src', /cap-visibility/);
  await expect(active).toHaveCSS('opacity', '1');
  await expect(active).toHaveCSS('transform', 'none');
  await expect(art.locator('.cap-art__object[data-cap="0"]')).toHaveCSS('opacity', '0');

  await section.getByRole('button', { name: 'Media' }).click();
  await expect(visibility).toHaveAttribute('aria-pressed', 'false');
  await expect(art).toHaveAttribute('data-active', '2');

  await section.getByRole('button', { name: 'Media' }).click();
  await page.mouse.move(0, 0);
  await expect(art).not.toHaveAttribute('data-active');
  await expect(art.locator('.cap-art__object[data-cap="0"]')).toHaveCSS('opacity', '1');
});

test('selecting a capability shows its blurb, and the button is described by it (D74)', async ({ page, isMobile }) => {
  await page.goto('/');
  const section = page.locator('#services');
  const detail = section.locator('.cap-detail');
  await expect(detail.locator('.cap-detail__hint')).toBeVisible();
  await expect(detail.locator('.cap-detail__item:visible')).toHaveCount(0);
  const systems = section.getByRole('button', { name: 'Systems' });
  await expect(systems).toHaveAccessibleDescription(/inquiry forms, booking and follow-up/);
  await systems.click();
  await expect(detail.locator('.cap-detail__hint')).toBeHidden();
  if (isMobile) {
    // On phones it opens under the selected item
    const more = section.locator('.cap', { has: page.getByRole('button', { name: 'Systems' }) }).locator('.cap__more');
    await expect(more).toBeVisible();
    await expect(section.locator('.cap__more:visible')).toHaveCount(1);
  } else {
    await expect(detail.locator('.cap-detail__item.is-active')).toContainText('Systems');
    await expect(detail.locator('.cap-detail__item.is-active')).toBeVisible();
  }
});

test.describe('capabilities without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the blurbs stay out of the page', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#services .cap-detail')).toBeHidden();
  });
});

test('the capabilities art is decorative, with one object for each capability (D72)', async ({ page }) => {
  await page.goto('/');
  const art = page.locator('#services .cap-art');
  await expect(art).toHaveAttribute('aria-hidden', 'true');
  const objects = art.locator('img.cap-art__object');
  await expect(art.locator('img')).toHaveCount(6);
  for (const img of await objects.all()) await expect(img).toHaveAttribute('alt', '');
  const caps = await objects.evaluateAll((imgs) => imgs.map((img) => img.getAttribute('data-cap')).sort());
  expect(caps).toEqual(['0', '1', '2', '3', '4', '5']);
});

test('each approach step has its picture, decorative, before the words (D72)', async ({ page }) => {
  await page.goto('/');
  const steps = page.locator('#approach .step');
  await expect(steps.getByRole('heading', { level: 3 })).toHaveText(['Understand', 'Refine', 'Create', 'Sustain']);
  for (const step of await steps.all()) {
    await expect(step.locator('.step__art')).toHaveAttribute('aria-hidden', 'true');
    await expect(step.locator('.step__art img')).toHaveAttribute('alt', '');
  }
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('capabilities are a plain list of headings', async ({ page }) => {
    await page.goto('/');
    const section = page.locator('#services');
    await expect(section.getByRole('button')).toHaveCount(0);
    await expect(section.getByRole('heading', { level: 3 })).toHaveCount(6);
  });
});

test('every page heading sets one word in the serif accent, without changing its text (D76)', async ({ page }) => {
  for (const path of ['/', '/about', '/assessment', '/contact', '/request-received', '/404']) {
    await page.goto(path);
    for (const heading of await page.locator('main :is(h1, h2)').all()) {
      await expect(heading.locator('.serif'), `${path}: ${await heading.textContent()}`).toHaveCount(1);
    }
  }
  await page.goto('/');
  await expect(page.locator('#approach-heading')).toHaveText('A more considered approach.');
  // The hero title is the one heading set wholly in the serif (D77)
  const title = await page.locator('#home-title').evaluate((el) => getComputedStyle(el));
  expect(title.fontFamily).toContain('DM Serif Display');
  expect(title.fontStyle).toBe('italic');
  expect(title.textTransform).toBe('none');
  await expect(page.locator('#approach-heading .serif')).toHaveText('considered');
  await expect(page.locator('#services-heading .serif')).toHaveText('complete');
  await expect(page.locator('#audiences-heading')).toHaveText('Good work deserves to be seen.');
  // On the deep bands the accent is Sea Glass, not the Petrol used on light grounds
  const color = (sel: string) => page.locator(sel).evaluate((el) => getComputedStyle(el).color);
  const light = await color('#approach-heading .serif');
  for (const sel of ['#presence-heading .serif', '#audiences-heading .serif']) {
    expect(await color(sel), sel).not.toBe(light);
  }
  await page.goto('/about');
  await expect(page.locator('#name-heading')).toHaveText('The idea behind our name.');
});

test('the five stages are an ordered list drawn as ripples (D76)', async ({ page }) => {
  await page.goto('/');
  const stages = page.locator('#presence').getByRole('list', { name: 'Discover, understand, trust, engage, act' });
  await expect(stages.locator('.ripple__title')).toHaveText(['Discover', 'Understand', 'Trust', 'Engage', 'Act']);
  await expect(stages.locator('.ripple__index').first()).toHaveAttribute('aria-hidden', 'true');
});

test('the ways to work are five packages, led by the assessment (D76)', async ({ page }) => {
  await page.goto('/');
  const packages = page.locator('#engagements').getByRole('listitem');
  await expect(packages.getByRole('heading', { level: 3 })).toHaveText([
    'Assessment',
    'Refresh',
    'Transformation',
    'Launch',
    'Care',
  ]);
  await expect(packages.locator('.package__meta')).toHaveText([
    /Where to start/,
    /Project/,
    /Project/,
    /Project/,
    /Ongoing/,
  ]);
  const lead = packages.first();
  await expect(lead.getByRole('link', { name: 'Request a free assessment' })).toBeVisible();
  await expect(page.locator('#engagements').getByText(/\$/)).toHaveCount(0);
});

test('the hero artwork is decorative and loads first (D65)', async ({ page }) => {
  await page.goto('/');
  const art = page.locator('.home-hero__art img');
  await expect(art).toHaveAttribute('alt', '');
  await expect(art).toHaveAttribute('fetchpriority', 'high');
});

test('below 960px the hero artwork sits under the copy, clear of the text', async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 900 });
  await page.goto('/');
  const lede = await page.locator('.home-hero .lede').boundingBox();
  const art = await page.locator('.home-hero__art').boundingBox();
  expect(art!.y).toBeGreaterThanOrEqual(lede!.y + lede!.height);
});
