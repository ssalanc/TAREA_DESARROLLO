const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  await page.goto('http://localhost:8000', { waitUntil: 'networkidle' });
  console.log('✅ Página cargada');
  
  await page.screenshot({ path: 'screenshot-hero.png', fullPage: false });
  console.log('✅ Captura 1: Hero section');
  
  await page.click('a[href="#registro"]');
  await page.waitForTimeout(500);
  console.log('✅ Click en link "Registro"');
  
  const formSection = await page.$('#registro');
  if (formSection) {
    await page.screenshot({ path: 'screenshot-form.png', fullPage: false });
    console.log('✅ Captura 2: Formulario visible');
  }
  
  const submitBtn = await page.$('button[type="submit"]');
  if (submitBtn) {
    await submitBtn.click();
    await page.waitForTimeout(500);
    console.log('✅ Click en submit (campos vacíos)');
  }
  
  await page.fill('#nombre', 'Ana García');
  await page.fill('#email', 'ana@ejemplo.com');
  await page.fill('#password', 'Password123!');
  await page.click('input[name="nivel"][value="Intermedio"]');
  await page.click('#terminos');
  console.log('✅ Formulario rellenado');
  
  await submitBtn.click();
  await page.waitForTimeout(500);
  console.log('✅ Submit con datos válidos');
  
  const successMsg = await page.$('.success-message:not(.hidden)');
  if (successMsg) {
    console.log('✅ Mensaje de éxito mostrado');
  }
  
  await browser.close();
})();
