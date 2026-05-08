import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('SauceDemo E2E Tests - POM', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    await loginPage.goto();
  });

  test('Successful Login and End-to-End Purchase', async () => {
    // Login
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(inventoryPage.inventoryList).toBeVisible();

    // Add items to cart
    await inventoryPage.addItemToCart('Sauce Labs Backpack');
    await inventoryPage.addItemToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    // Go to cart
    await inventoryPage.goToCart();
    await expect(cartPage.cartItems).toHaveCount(2);

    // Remove one item
    await cartPage.removeItem('Sauce Labs Bike Light');
    await expect(cartPage.cartItems).toHaveCount(1);

    // Checkout
    await cartPage.checkout();
    await checkoutPage.fillInformation('Test', 'User', '12345');
    await checkoutPage.finish();

    // Verify Completion
    await checkoutPage.expectComplete();
  });

  test('Failed Login - Invalid Credentials', async () => {
    await loginPage.login('invalid_user', 'wrong_password');
    await loginPage.expectLoginError();
  });

  test('Failed Login - Locked Out User', async () => {
    await loginPage.login('locked_out_user', 'secret_sauce');
    await loginPage.expectLoginError();
    await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out.');
  });

  test('Sort Products by Price (Low to High)', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.sortItems('lohi');
    
    const prices = await page.locator('.inventory_item_price').allInnerTexts();
    const numericPrices = prices.map(p => parseFloat(p.replace('$', '')));
    const sortedPrices = [...numericPrices].sort((a, b) => a - b);
    
    expect(numericPrices).toEqual(sortedPrices);
  });

  test('Checkout with Empty Cart (New Scenario Recorded)', async () => {
    // 1. Login
    await loginPage.login('standard_user', 'secret_sauce');

    // 2. Go straight to cart and checkout
    await inventoryPage.goToCart();
    await cartPage.checkout();

    // 3. Fill information (Using POM)
    await checkoutPage.fillInformation('Prueba', 'Vacia', '00000');
    
    // 4. Finish
    await checkoutPage.finish();

    // 5. Assertion: Verify the order completed successfully
    await checkoutPage.expectComplete();
  });
});
