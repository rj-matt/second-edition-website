import { test, expect } from '@playwright/test';
import { pagesWithShell } from './pages';

const path = pagesWithShell[0];

test('skip link is the first tab stop and moves focus to the main content', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Keyboard navigation is checked at desktop size.');
  await page.goto(path);
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('main#main')).toBeFocused();
});

test('desktop shows the main navigation and hides the Menu button', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Desktop layout only.');
  await page.goto(path);
  const nav = page.getByRole('navigation', { name: 'Main', exact: true });
  await expect(nav).toBeVisible();
  await expect(nav.getByRole('link', { name: 'About' })).toBeVisible();
  await expect(page.locator('[data-menu-open]')).toBeHidden();
});

test.describe('phone menu', () => {
  test('opens as a dialog, closes with Escape, and returns focus', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Phone layout only.');
    await page.goto(path);
    const menuButton = page.getByRole('button', { name: 'Menu', exact: true });
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await menuButton.click();
    const dialog = page.getByRole('dialog', { name: 'Menu' });
    await expect(dialog).toBeVisible();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    await expect(dialog.getByRole('link', { name: 'About' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(menuButton).toBeFocused();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  });

  test('closes with the close button', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Phone layout only.');
    await page.goto(path);
    await page.getByRole('button', { name: 'Menu', exact: true }).click();
    await page.getByRole('button', { name: 'Close menu' }).click();
    await expect(page.getByRole('dialog', { name: 'Menu' })).toBeHidden();
  });

  test('keeps the phone header to the lockup and Menu, with the assessment link in the menu', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Phone layout only.');
    await page.goto(path);
    await expect(page.locator('.site-header .header-cta')).toBeHidden();
    await page.getByRole('button', { name: 'Menu', exact: true }).click();
    await expect(page.getByRole('dialog', { name: 'Menu' }).getByRole('link', { name: 'Request a free assessment' })).toBeVisible();
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('Menu links to the footer navigation', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Phone layout only.');
    await page.goto(path);
    const menuLink = page.getByRole('link', { name: 'Menu', exact: true });
    await expect(menuLink).toHaveAttribute('href', '#footer-nav');
    await menuLink.click();
    await expect(page.locator('#footer-nav')).toBeInViewport();
  });
});

test('brand links home with a clear name, and the main navigation reaches its sections', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Desktop layout only.');
  await page.goto('/about');
  const header = page.locator('.site-header');
  await expect(header.getByRole('link', { name: 'Second Edition, home' })).toBeVisible();
  const nav = page.getByRole('navigation', { name: 'Main', exact: true });
  await expect(nav.getByRole('link')).toHaveText(['Approach', 'Services', 'About']);
  await expect(nav.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');
  await nav.getByRole('link', { name: 'Approach' }).click();
  await expect(page).toHaveURL(/\/#approach$/);
  await expect(page.locator('#approach')).toBeInViewport();
});

test('footer lists every page, including Contact', async ({ page }) => {
  await page.goto(path);
  const footerNav = page.getByRole('navigation', { name: 'Footer' });
  await expect(footerNav.getByRole('link')).toHaveText(['Approach', 'Services', 'About', 'Contact', 'Free assessment']);
});

test('header and menu controls meet the 44px minimum target height', async ({ page }) => {
  // About, not Home: Home leaves the lockup out of the header bar (D74)
  await page.goto('/about');
  for (const locator of [page.locator('.header-cta:visible, .menu-toggle:visible').first(), page.locator('.site-header .wordmark')]) {
    const box = await locator.boundingBox();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
  }
});

test('buttons meet the 44px minimum target height', async ({ page }) => {
  await page.goto(path);
  const buttons = page.locator('.btn:visible');
  const count = await buttons.count();
  expect(count).toBeGreaterThan(0);
  for (let i = 0; i < count; i++) {
    const box = await buttons.nth(i).boundingBox();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
  }
});
