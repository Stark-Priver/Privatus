const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();

  const htmlPath = path.resolve(__dirname, 'cv.html');
  await page.goto(`file:///${htmlPath.replace(/\\/g, '/')}`, {
    waitUntil: 'networkidle0',
  });

  await page.pdf({
    path: path.resolve(__dirname, '..', 'public', 'Privatus_Cosmas_CV.pdf'),
    format: 'A4',
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  });

  console.log('✓ PDF generated → public/Privatus_Cosmas_CV.pdf');
  await browser.close();
})();
