import { test, expect } from '@playwright/test';

test.describe('SauceDemo E2E Test', () => {

  test('Complete purchase flow', async ({ page }) => {

    // 1. Navigate to SauceDemo
    await page.goto('https://www.saucedemo.com/');

    // 2. Login
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    // Assertion: Successfully logged in
    await expect(page).toHaveURL(/inventory/);

    // 3. Add item to cart
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');

    // Verify cart badge updated
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');

    // 4. Go to cart
    await page.click('.shopping_cart_link');

    // Assertion: Item is in cart
    await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');

    // 5. Proceed to checkout
    await page.click('#checkout');

    // 6. Fill checkout info
    await page.fill('#first-name', 'Amer');
    await page.fill('#last-name', 'QA');
    await page.fill('#postal-code', '1000');

    await page.click('#continue');

    // 7. Verify overview page
    await expect(page).toHaveURL(/checkout-step-two/);

    // 8. Finish purchase
    await page.click('#finish');

    // 9. Final assertion
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  });

});