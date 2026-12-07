# Playwright Swag Labs Portfolio

Proyecto de automatización de pruebas web sobre **Swag Labs** (`https://www.saucedemo.com/`) con **Playwright** y **JavaScript**.

## Casos incluidos

* **Validación de imagen con XPath y localizadores (`tests/bike-image-validation.spec.js`):** inicio de sesión con localizadores de Playwright, selección de la imagen de *Sauce Labs Bike Light* mediante XPath y validación de visibilidad y ausencia de texto (`toBeVisible()` y `toHaveText('')`).
* **Flujo con `codegen` (`tests/cart-flow.spec.js`):** grabación de interacción de usuario (login, agregar producto y abrir el carrito) con validación exacta del ítem agregado.

## Cómo ejecutar las pruebas

```bash
npx playwright test