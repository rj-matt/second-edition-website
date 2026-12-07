import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { pages } from './pages';

// WCAG 2.2 AA via axe-core, at phone and desktop sizes (see the projects in
// playwright.config.ts). Any violation fails the run.
for (const path of pages) {
  test(`no automated accessibility violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    const summary = results.violations.map(
      (v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`,
    );
    expect(summary).toEqual([]);
  });

  test(`page structure on ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main#main')).toHaveCount(1);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });
}

// Reflow (WCAG 1.4.10): at 320 CSS px, which is 1280px zoomed to 400%, no page
// scrolls sideways, even with the wider text spacing of WCAG 1.4.12.
const textSpacing =
  '*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}';
for (const path of pages) {
  test(`${path} reflows at 320px with wider text spacing`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(path);
    await page.addStyleTag({ content: textSpacing });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBe(0);
  });
}

test('form checkboxes are at least 24px and forward links at least 44px tall', async ({ page }) => {
  await page.goto('/assessment');
  const box = await page.locator('main input[type=checkbox]').first().boundingBox();
  expect(box!.width).toBeGreaterThanOrEqual(24);
  expect(box!.height).toBeGreaterThanOrEqual(24);
  await page.goto('/contact');
  const link = await page.locator('main .text-link--forward').first().boundingBox();
  expect(link!.height).toBeGreaterThanOrEqual(44);
});
