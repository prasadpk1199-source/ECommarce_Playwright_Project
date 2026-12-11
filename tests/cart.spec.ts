import { test, expect } from '@playwright/test';

test.describe('Shopping Cart Scenarios', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/.*inventory\.html/);
  });

  test('Add a product to cart and verify it in the cart page', async ({ page }) => {
    const productName = 'Sauce Labs Backpack';

    // 1. Add product from the Products page
    await page
      .locator('.inventory_item')
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Add to cart' })
      .click();

    // 2. Verify cart badge updates to 1
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');

    // 3. Navigate to Cart and verify the added item details
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/.*cart\.html/);

    await expect(page.locator('.inventory_item_name')).toHaveText(productName);
    await expect(page.locator('.inventory_item_price')).toHaveText('$29.99');
    await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();
  });
});
