import { chromium } from 'playwright-core';
import { promises as fs } from 'fs';
import path from 'path';

const OUT_DIR = path.resolve(process.cwd(), 'public', 'screens');
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const BASE_URL = 'http://localhost:3000';

async function main() {
  const samplePdfPath = path.join(OUT_DIR, 'BTech_Thesis_Final.pdf');
  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const mobileCtx = await browser.newContext({
      viewport: { width: 430, height: 932 },
      deviceScaleFactor: 3,
    });
    const mPage = await mobileCtx.newPage();
    mPage.setDefaultTimeout(30000);

    let currentJobStatus = 'PENDING';
    let currentOrderStatus = 'PAID';

    await mPage.route('**/api/orders', async (route) => {
      if (route.request().method() === 'POST') {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            success: true,
            orderId: 'ord_live_9410',
            orderNumber: 'PRN-9410',
            amount: 240,
            gatewayOrderId: 'upi_order_9410',
          }),
        });
      } else {
        await route.continue();
      }
    });

    await mPage.route('**/api/payments/mock-webhook', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true }),
      });
    });

    await mPage.route('**/api/orders/*/status', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          orderNumber: 'PRN-9410',
          status: currentOrderStatus,
          totalAmount: 240,
          jobStatus: currentJobStatus,
          printer: 'Canon_LBP2900',
          error: null,
        }),
      });
    });

    console.log('Opening /app...');
    await mPage.goto(`${BASE_URL}/app`, { waitUntil: 'domcontentloaded' });
    await mPage.waitForSelector('text=Upload Your Document');
    await mPage.locator('input[type="file"]').setInputFiles(samplePdfPath);
    await mPage.waitForSelector('text=Print Customization');

    await mPage.click('button:has-text("Full Color")');
    await mPage.click('button:has-text("Double Sided (Duplex)")');
    await mPage.locator('.stepper-btn').nth(1).click();
    await mPage.waitForTimeout(300);

    console.log('Proceeding to UPI QR Payment...');
    await mPage.locator('.btn-checkout-primary').scrollIntoViewIfNeeded();
    await mPage.click('.btn-checkout-primary');
    await mPage.waitForSelector('text=Scan & Pay via UPI');
    await mPage.waitForTimeout(1800);
    console.log('Capturing kiosk-3-payment.png...');
    await mPage.screenshot({ path: path.join(OUT_DIR, 'kiosk-3-payment.png') });

    console.log('Simulating payment completion...');
    await mPage.locator('.btn-verify-payment').scrollIntoViewIfNeeded();
    await mPage.click('.btn-verify-payment');
    await mPage.waitForSelector('text=Live Dispatch Status');
    await mPage.waitForTimeout(800);
    console.log('Capturing kiosk-4-status-paid.png...');
    await mPage.screenshot({ path: path.join(OUT_DIR, 'kiosk-4-status-paid.png') });

    currentOrderStatus = 'COMPLETED';
    currentJobStatus = 'COMPLETED';
    await mPage.waitForTimeout(3000);
    console.log('Capturing kiosk-4-status-done.png...');
    await mPage.screenshot({ path: path.join(OUT_DIR, 'kiosk-4-status-done.png') });

    console.log('Capturing landing-mobile.png...');
    await mPage.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    await mPage.waitForSelector('text=Turn any printer');
    await mPage.waitForTimeout(500);
    await mPage.screenshot({ path: path.join(OUT_DIR, 'landing-mobile.png') });

    await fs.unlink(samplePdfPath).catch(() => {});
    await fs.unlink(path.join(OUT_DIR, 'sample-thesis.pdf')).catch(() => {});
    console.log('All remaining screenshots captured!');
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
