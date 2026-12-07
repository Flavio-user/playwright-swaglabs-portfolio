const { test, expect } = require('@playwright/test');

test('Validar imagen de bicicleta con XPath y localizadores en Swag Labs', async ({ page }) => {
  // 1. Login con localizadores propios de Playwright
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // 2. Localizar la imagen de la bicicleta usando XPath (localizador propio de la página)
  const bikeImage = page.locator('//img[@alt="Sauce Labs Bike Light"]');

  // 3. Validar que la imagen esté visible y que no tenga texto
  await expect(bikeImage).toBeVisible();
  await expect(bikeImage).toHaveText('');

  // 4. Validar el texto del producto con otro localizador de Playwright
  await expect(page.getByText('Sauce Labs Bike Light')).toBeVisible();
});