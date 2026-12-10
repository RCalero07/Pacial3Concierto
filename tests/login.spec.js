const { test, expect } = require('@playwright/test');

test.use({
  launchOptions: { slowMo: 1000 }
});

test('login correcto abre la segunda ventana', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await page.fill('#usuario', 'Operario');
  await page.fill('#clave', 'Caliventas');
  await page.click('#btnLogin');
  await expect(page.locator('#vistaApp')).toBeVisible();
});

test('login incorrecto muestra error', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await page.fill('#usuario', 'Operario');
  await page.fill('#clave', 'clavemala');
  await page.click('#btnLogin');
  await expect(page.locator('#errorLogin'))
    .toHaveText('Usuario o contraseña incorrectos');
});

// node server.js y npx playwright test tests/login.spec.js --headed