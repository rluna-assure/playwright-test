import { test, expect } from '@playwright/test';

test.describe('Pruebas Visuales Saucedemo', () => {
  test('Snapshot de la página de Login', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    
    // Esto creará la imagen de referencia la primera vez
    await expect(page).toHaveScreenshot('login-page.png');
  });

  test('Snapshot del Inventario', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    
    // Compara el inventario completo
    await expect(page).toHaveScreenshot('inventory-page.png');
  });

  test('Snapshot del Carrito', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('.shopping_cart_link').click();
    
    await expect(page).toHaveScreenshot('cart-page.png');
  });

  test('Snapshot Formulario Checkout', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await page.locator('.shopping_cart_link').click();
    await page.locator('[data-test="checkout"]').click();
    
    await expect(page).toHaveScreenshot('checkout-info-page.png');
  });

  test('Snapshot Éxito de Compra', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await page.locator('.shopping_cart_link').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('Test');
    await page.locator('[data-test="lastName"]').fill('User');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.locator('[data-test="continue"]').click();
    await page.locator('[data-test="finish"]').click();
    
    await expect(page).toHaveScreenshot('checkout-complete-page.png');
  });
});
