import { test, expect } from '@playwright/test';
import { pages } from './pages';

// Stillwater Phase 5: the pages beyond Home.

for (const path of pages) {
  test(`${path} has exactly one h1`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  });
}

test('assessment shows the five areas in order and one action to the form', async ({ page }) => {
  await page.goto('/assessment');
  const areas = page.locator('#areas').getByRole('list', { name: 'Discover, understand, trust, engage, act' });
  await expect(areas.getByRole('listitem')).toHaveText([/Discover/, /Understand/, /Trust/, /Engage/, /Act/]);
  const hero = page.locator('.hero');
  await expect(hero.getByRole('link')).toHaveCount(1);
  await expect(hero.getByRole('link', { name: 'Request an assessment' })).toHaveAttribute('href', '#request');
  await expect(hero.locator('.test-window')).toHaveAttribute('aria-hidden', 'true');
});

test('confirmation lists the three next steps in order', async ({ page }) => {
  await page.goto('/request-received');
  const steps = page.getByRole('list', { name: 'What happens next' });
  await expect(steps.getByRole('listitem')).toHaveText([/Confirmation/, /Assessment/, /Conversation/]);
});

test('pages that end with a closing band join it to the footer', async ({ page }) => {
  for (const path of ['/', '/about']) {
    await page.goto(path);
    await expect(page.locator('.cta-band')).toHaveCount(1);
    await expect(page.locator('.site-footer')).toHaveClass(/site-footer--joined/);
  }
  await page.goto('/contact');
  await expect(page.locator('.site-footer')).not.toHaveClass(/site-footer--joined/);
});

test('the not-found page keeps the full navigation', async ({ page }) => {
  await page.goto('/404');
  await expect(page.getByRole('link', { name: 'Second Edition, home' }).first()).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Footer' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Go to the homepage' })).toBeVisible();
});
