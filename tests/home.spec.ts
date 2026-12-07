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

test('selected work stays hidden until permission is on file (D53)', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText(/selected work/i)).toHaveCount(0);
});

test('selecting a capability brings its ribbon forward, and selecting it again clears it', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#services');
  const art = section.locator('.sculpture');
  const visibility = section.getByRole('button', { name: 'Visibility' });
  await expect(section.getByRole('button')).toHaveCount(6);
  await expect(visibility).toHaveAttribute('aria-pressed', 'false');

  await visibility.focus();
  await page.keyboard.press('Enter');
  await expect(visibility).toHaveAttribute('aria-pressed', 'true');
  await expect(art).toHaveAttribute('data-active', '3');
  await expect(art.locator('.sculpture__layer.is-active')).toHaveCount(1);

  await section.getByRole('button', { name: 'Media' }).click();
  await expect(visibility).toHaveAttribute('aria-pressed', 'false');
  await expect(art).toHaveAttribute('data-active', '2');

  await section.getByRole('button', { name: 'Media' }).click();
  await page.mouse.move(0, 0);
  await expect(art).not.toHaveAttribute('data-active');
});

test('the capabilities sculpture is decorative, with one ribbon for each capability (D72)', async ({ page }) => {
  await page.goto('/');
  const art = page.locator('#services .sculpture');
  await expect(art).toHaveAttribute('aria-hidden', 'true');
  const layers = art.locator('img');
  await expect(layers).toHaveCount(6);
  for (const layer of await layers.all()) await expect(layer).toHaveAttribute('alt', '');
  const caps = await layers.evaluateAll((imgs) => imgs.map((img) => img.getAttribute('data-cap')).sort());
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

test('the serif accent sets only the closing words of four headlines (D65)', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1 .serif')).toHaveText('Digital Presence.');
  await expect(page.locator('#assessment-heading .serif')).toHaveText('possible.');
  await expect(page.locator('#audiences-heading .serif')).toHaveText('seen.');
  await expect(page.locator('#audiences-heading')).toHaveText('Good work deserves to be seen.');
  await expect(page.locator('.serif')).toHaveCount(3);
  await page.goto('/about');
  await expect(page.locator('#name-heading .serif')).toHaveText('our name.');
  await expect(page.locator('#name-heading')).toHaveText('The idea behind our name.');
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
