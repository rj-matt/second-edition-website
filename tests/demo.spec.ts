import { test, expect } from '@playwright/test';

// Transformation demo on the homepage (Stillwater Phase 8, D71).

test('the demo is labelled as an invented example', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#home-demo .tx__label')).toContainText('Invented example');
  await expect(page.locator('#home-demo .tx__label')).toContainText("isn't a real business");
});

test('touchpoints are tabs that arrow keys move between, showing one panel at a time', async ({ page }) => {
  await page.goto('/');
  const demo = page.locator('#home-demo');
  const tabs = demo.getByRole('tab');
  await expect(tabs).toHaveText(['Listing', 'Homepage', 'Inquiry']);
  await expect(tabs.first()).toHaveAttribute('aria-selected', 'true');
  await expect(demo.getByRole('tabpanel')).toHaveCount(1);

  await tabs.first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.nth(1)).toBeFocused();
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  await expect(demo.getByRole('tabpanel')).toHaveAccessibleName('Homepage');

  await page.keyboard.press('End');
  await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('ArrowRight');
  await expect(tabs.first()).toHaveAttribute('aria-selected', 'true');
});

test('Before and After switch the screen and the announced caption', async ({ page }) => {
  await page.goto('/');
  const demo = page.locator('#home-demo');
  const before = demo.getByRole('button', { name: 'Before', exact: true });
  const after = demo.getByRole('button', { name: 'After', exact: true });
  const panel = demo.getByRole('tabpanel');
  const caption = panel.locator('.tx__caption');

  await expect(before).toHaveAttribute('aria-pressed', 'true');
  await expect(caption).toHaveAttribute('aria-live', 'polite');
  await expect(caption).toHaveText(/^Before:/);
  await expect(panel.locator('.tx__screen--before')).toBeVisible();
  await expect(panel.locator('.tx__screen--after')).toBeHidden();

  await after.click();
  await expect(after).toHaveAttribute('aria-pressed', 'true');
  await expect(before).toHaveAttribute('aria-pressed', 'false');
  await expect(caption).toHaveText(/^After:/);
  await expect(panel.locator('.tx__screen--after')).toBeVisible();
  await expect(panel.locator('.tx__screen--before')).toBeHidden();
});

test('the screens are pictures: hidden from assistive technology, inert, with nothing to focus', async ({ page }) => {
  await page.goto('/');
  const stages = page.locator('#home-demo .tx__stage');
  await expect(stages).toHaveCount(3);
  for (const stage of await stages.all()) {
    await expect(stage).toHaveAttribute('aria-hidden', 'true');
  }
  await expect(page.locator('#home-demo .tx__screen:not([inert])')).toHaveCount(0);
  await expect(page.locator('#home-demo .tx__stage').locator('a, button, input, select, textarea')).toHaveCount(0);
});

test('each "after" screen is a decorative picture of the refreshed touchpoint (D73)', async ({ page }) => {
  await page.goto('/');
  const shots = page.locator('#home-demo .tx__screen--after img');
  await expect(shots).toHaveCount(3);
  for (const shot of await shots.all()) await expect(shot).toHaveAttribute('alt', '');
  await page.locator('#home-demo').getByRole('button', { name: 'After', exact: true }).click();
  await expect(page.locator('#home-demo .tx__screen--after img').first()).toBeVisible();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('every touchpoint shows its before and after, with no controls', async ({ page }) => {
    await page.goto('/');
    const demo = page.locator('#home-demo');
    await expect(demo.locator('.tx__controls')).toBeHidden();
    await expect(demo.getByRole('heading', { level: 3 })).toHaveText([
      'Search listing',
      'Homepage',
      'Custom cake inquiry',
    ]);
    await expect(demo.locator('.tx__screen:visible')).toHaveCount(6);
  });
});
