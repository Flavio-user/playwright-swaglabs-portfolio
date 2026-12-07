const { test, expect } = require('@playwright/test');

test('Flujo con codegen: login, agregar remera e ir al carrito', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();

  // Validar que el producto agregado esté visible en el carrito (coincidencia exacta)
  await expect(page.getByText('Sauce Labs Bolt T-Shirt', { exact: true })).toBeVisible();
});