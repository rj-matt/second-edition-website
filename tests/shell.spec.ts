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
  await expect(nav.getByRole('link', { name: 'Services' })).toBeVisible();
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
    await expect(dialog.getByRole('link', { name: 'Services' })).toBeVisible();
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

  test('keeps the assessment button visible outside the menu', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Phone layout only.');
    await page.goto(path);
    const header = page.locator('.site-header');
    await expect(header.getByRole('link', { name: 'Free assessment' })).toBeVisible();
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
