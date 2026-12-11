import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('page loads with title and learning banner', async ({ page }) => {
  await expect(page).toHaveTitle(/Oak & Crumb/);
  await expect(page.getByText('LEARNING PROJECT')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Menu' })).toBeVisible();
});

test('menu shows all four products by default', async ({ page }) => {
  await expect(page.getByTestId('product')).toHaveCount(4);
});

test('category filter shows only pastries', async ({ page }) => {
  await page.getByRole('button', { name: 'Pastries' }).click();
  await expect(page.getByTestId('product')).toHaveCount(2);
  await expect(page.getByText('Butter croissant')).toBeVisible();
  await expect(page.getByText('Baguette')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Pastries' })).toHaveAttribute('aria-pressed', 'true');
});

test('adding items updates cart and total', async ({ page }) => {
  await expect(page.getByText('Your cart is empty.')).toBeVisible();
  await page.getByRole('button', { name: 'Add Sourdough loaf' }).click();
  await page.getByRole('button', { name: 'Add Sourdough loaf' }).click();
  await page.getByRole('button', { name: 'Add Baguette' }).click();
  await expect(page.locator('#cart .qty').first()).toHaveText('2');
  await expect(page.locator('#total')).toHaveText('$16.00');
  await expect(page.getByText('Your cart is empty.')).toBeHidden();
});

test('removing an item lowers the total', async ({ page }) => {
  await page.getByRole('button', { name: 'Add Butter croissant' }).click();
  await page.getByRole('button', { name: 'Add Butter croissant' }).click();
  await page.getByRole('button', { name: 'Remove Butter croissant' }).click();
  await expect(page.locator('#total')).toHaveText('$3.50');
  await page.getByRole('button', { name: 'Remove Butter croissant' }).click();
  await expect(page.getByText('Your cart is empty.')).toBeVisible();
});

test('empty form shows validation errors and no success', async ({ page }) => {
  await page.getByRole('button', { name: 'Place order' }).click();
  await expect(page.getByText('Enter your name.')).toBeVisible();
  await expect(page.getByText('Enter a valid email address.')).toBeVisible();
  await expect(page.getByText('Add at least one item to your cart.')).toBeVisible();
  await expect(page.getByRole('status')).toBeHidden();
});

test('invalid email is rejected', async ({ page }) => {
  await page.getByRole('button', { name: 'Add Baguette' }).click();
  await page.getByLabel('Name').fill('Anna');
  await page.getByLabel('Email').fill('not-an-email');
  await page.getByRole('button', { name: 'Place order' }).click();
  await expect(page.getByText('Enter a valid email address.')).toBeVisible();
  await expect(page.getByLabel('Email')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByRole('status')).toBeHidden();
});

test('successful order shows confirmation and clears cart and form', async ({ page }) => {
  await page.getByRole('button', { name: 'Add Sourdough loaf' }).click();
  await page.getByRole('button', { name: 'Add Cinnamon roll' }).click();
  await page.getByLabel('Name').fill('Anna');
  await page.getByLabel('Email').fill('anna@example.com');
  await page.getByRole('button', { name: 'Place order' }).click();
  await expect(page.getByRole('status')).toContainText('Thanks, Anna! Order of 2 item(s), total $10.50');
  await expect(page.getByText('Your cart is empty.')).toBeVisible();
  await expect(page.getByLabel('Name')).toHaveValue('');
});

test('form can be completed with keyboard only', async ({ page }) => {
  await page.getByRole('button', { name: 'Add Baguette' }).focus();
  await page.keyboard.press('Enter');
  await page.getByLabel('Name').focus();
  await page.keyboard.type('Ivan');
  await page.keyboard.press('Tab');
  await page.keyboard.type('ivan@example.com');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('status')).toContainText('Thanks, Ivan!');
});
