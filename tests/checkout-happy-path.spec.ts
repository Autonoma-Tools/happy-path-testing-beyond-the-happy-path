// Canonical happy-path test. Passes for the canonical flow; misses qty=0, currency, expiry-format, and abandoned-cart cases.
import { test, expect } from '@playwright/test';

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000';

test('checkout happy path: product → cart → checkout → confirmation', async ({ page }) => {
  await page.goto(`${BASE_URL}/products/sample-product`);

  await page.getByRole('button', { name: /add to cart/i }).click();

  await page.getByRole('link', { name: /view cart|cart/i }).first().click();

  await page.getByRole('button', { name: /checkout/i }).click();

  await page.getByLabel(/full name/i).fill('Sam Buyer');
  await page.getByLabel(/email/i).fill('sam@example.com');
  await page.getByLabel(/address line 1/i).fill('123 Test St');
  await page.getByLabel(/city/i).fill('Springfield');
  await page.getByLabel(/postal code|zip/i).fill('00000');
  await page.getByLabel(/country/i).selectOption({ label: 'United States' });

  await page.getByLabel(/card number/i).fill('4242 4242 4242 4242');
  await page.getByLabel(/expiry|expiration/i).fill('12/30');
  await page.getByLabel(/cvc|cvv/i).fill('123');

  await page.getByRole('button', { name: /place order|submit/i }).click();

  await expect(page.getByText(/order (confirmed|complete|received)/i)).toBeVisible();
});
