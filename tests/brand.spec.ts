import { test, expect } from '@playwright/test';
import { pages } from './pages';

// Stillwater Phase 7: the logo family (D67), square controls (D68) and one
// organic boundary per page (D69).

test('the header wordmark is live text in two faces, named once for assistive technology', async ({ page }) => {
  await page.goto('/about');
  const brand = page.locator('.site-header .wordmark');
  await expect(brand).toHaveAccessibleName('Second Edition, home');
  await expect(brand.locator('.wordmark__text')).toHaveAttribute('aria-hidden', 'true');
  await expect(brand.locator('.wordmark__text')).toHaveText('second edition');
  const serif = await brand.locator('.wordmark__serif').evaluate((el) => getComputedStyle(el));
  expect(serif.fontFamily).toContain('DM Serif Display');
  expect(serif.fontStyle).toBe('italic');
  await expect(brand.locator('img.mark')).toHaveAttribute('alt', '');
});

test('the footer wordmark uses the recolorable mark on the deep ground', async ({ page }) => {
  await page.goto('/');
  const brand = page.locator('.site-footer .wordmark');
  await expect(brand).toHaveClass(/wordmark--dark/);
  await expect(brand.locator('.mark--ink')).toHaveAttribute('aria-hidden', 'true');
});

test('buttons and header controls are square-cornered, and forward links end in a hidden arrow', async ({ page, isMobile }) => {
  await page.goto('/');
  const radius = (selector: string) =>
    page.locator(selector).first().evaluate((el) => parseFloat(getComputedStyle(el).borderTopLeftRadius));
  expect(await radius('.home-hero .btn')).toBeLessThanOrEqual(2);
  // Home leaves the header button out (D78), so check it on About
  if (!isMobile) {
    await page.goto('/about');
    expect(await radius('.header-cta')).toBeLessThanOrEqual(2);
    await page.goto('/');
  }
  const arrow = page.locator('.home-hero .btn .btn__arrow');
  await expect(arrow).toHaveAttribute('aria-hidden', 'true');
  await expect(page.locator('.home-hero .btn')).toHaveAccessibleName('Request a free assessment');
});

for (const path of pages) {
  test(`${path} has at most one organic boundary`, async ({ page }) => {
    await page.goto(path);
    const curves = (await page.locator('.boundary').count()) + (await page.locator('.site-footer__curve').count());
    // The gallery shows the boundary device on purpose, as a specimen.
    expect(curves).toBeLessThanOrEqual(path === '/gallery' ? 3 : 1);
  });
}

test('the closing mark is decorative and never sits behind the closing copy', async ({ page }) => {
  await page.goto('/');
  const band = page.locator('#audiences');
  await band.scrollIntoViewIfNeeded();
  await expect(band.locator('.cta-band__mark')).toHaveAttribute('aria-hidden', 'true');
  // Every heading, paragraph and the button ends either left of the mark
  // (desktop) or above it (phones).
  const besideText = await band.evaluate((el) => {
    const img = el.querySelector('.cta-band__mark img')!.getBoundingClientRect();
    return [...el.querySelectorAll('h2, p, .btn')].every((node) => {
      const r = node.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(node);
      const text = range.getBoundingClientRect();
      const right = Math.min(r.right, text.right || r.right);
      return right <= img.left || r.bottom <= img.top;
    });
  });
  expect(besideText).toBe(true);
});
