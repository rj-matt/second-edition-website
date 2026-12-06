import { test, expect } from '@playwright/test';

// Stillwater graphic devices (Phase 3), shown on /gallery.

test('test window starts finished when reduced motion is requested', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/gallery');
  await expect(page.locator('[data-reveal="pending"]')).toHaveCount(0);
  await expect(page.locator('.test-window')).toHaveAttribute('data-reveal', '');
});

test('test window waits off screen, then reveals once in view', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/gallery');
  const win = page.locator('.test-window');
  await expect(win).toHaveAttribute('data-reveal', 'pending');
  await win.scrollIntoViewIfNeeded();
  await expect(win).toHaveAttribute('data-reveal', 'done');
});

test('decorative artwork is hidden from assistive technology', async ({ page }) => {
  await page.goto('/gallery');
  for (const selector of ['.hero-planes', '.test-window', '.convergence', '.boundary']) {
    const first = page.locator(selector).first();
    await expect(first).toHaveAttribute('aria-hidden', 'true');
  }
});

test('stage line reads as an ordered list of five stages', async ({ page }) => {
  await page.goto('/gallery');
  const list = page.getByRole('list', { name: 'Discover, understand, trust, engage, act' });
  await expect(list.getByRole('listitem')).toHaveText([/Discover/, /Understand/, /Trust/, /Engage/, /Act/]);
});
