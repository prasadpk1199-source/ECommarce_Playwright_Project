import { test, expect } from '@playwright/test';

test('automate Swag Labs products page', async ({ page }) => {
  // 1. Log in
  await page.goto('https://www.saucedemo.com/');
  const username = (await page.locator('#login_credentials').innerText()).match(/\w+_user/)?.[0] ?? '';
  const password = (await page.locator('.login_password').innerText()).match(/secret_\w+/)?.[0] ?? '';

  await page.getByPlaceholder('Username').fill(username);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/.*inventory\.html/);

  // 2. Sort products (e.g., Price: low to high)
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

  // Verify the cheapest item ("Sauce Labs Onesie" at $7.99) is now first
  const firstProductTitle = page.locator('[data-test="inventory-item-name"]').first();
  await expect(firstProductTitle).toHaveText('Sauce Labs Onesie');

  // 3. Add specific items to the cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

  // 4. Verify the cart badge count updates to 2
  const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  await expect(cartBadge).toHaveText('2');

  // 5. Open the shopping cart
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/.*cart\.html/);
});