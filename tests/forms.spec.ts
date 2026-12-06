import { test, expect } from '@playwright/test';

// Demo forms (D43): the browser checks required fields, nothing is sent, and
// the visitor sees what would happen next.

test('assessment form blocks an empty submit, then shows the received page', async ({ page }) => {
  await page.goto('/assessment');
  await expect(page.getByText("This form isn't connected yet")).toBeVisible();
  const form = page.locator('#assessment-form');
  await form.getByRole('button', { name: 'Submit request' }).click();
  await expect(page).toHaveURL(/\/assessment$/);
  await expect(form.getByLabel('Your name')).toBeFocused();

  await form.getByLabel('Your name').fill('Test Person');
  await form.getByLabel('Email address').fill('test@example.com');
  await form.getByLabel('Organization name').fill('Test Organization');
  await form.getByLabel('Type of organization').selectOption('Nonprofit');
  await form.getByLabel('Location').fill('Oakland, CA');
  await form.getByLabel('What would you like your digital presence to help you achieve?').fill('More volunteers.');
  await form.getByLabel('When are you hoping to make changes?').selectOption('As soon as possible');
  await form.getByLabel(/I agree to the use of my information/).check();
  await form.getByRole('button', { name: 'Submit request' }).click();

  await expect(page).toHaveURL(/\/request-received$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Thank you for reaching out.');
  expect(page.url()).not.toContain('test@example.com');
});

test('contact form shows its confirmation without sending', async ({ page }) => {
  await page.goto('/contact');
  const form = page.locator('#contact-form');
  await form.getByLabel('Your name').fill('Test Person');
  await form.getByLabel('Email address').fill('test@example.com');
  await form.getByLabel('Tell us a little about what you have in mind.').fill('Hello.');
  await form.getByRole('button', { name: 'Send message' }).click();
  await expect(page.getByRole('status')).toContainText('Thanks for getting in touch.');
  await expect(page).toHaveURL(/\/contact$/);
});
