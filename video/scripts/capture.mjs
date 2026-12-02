import { chromium } from 'playwright-core';
import { promises as fs } from 'fs';
import path from 'path';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { PDFDocument, StandardFonts, rgb } = require('../../node_modules/pdf-lib');

const ROOT = path.resolve(process.cwd(), '..');
const OUT_DIR = path.resolve(process.cwd(), 'public', 'screens');
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const BASE_URL = 'http://localhost:3000';

async function createSamplePdf(filePath) {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.HelveticaBold);
  for (let i = 1; i <= 12; i++) {
    const page = doc.addPage([595, 842]);
    page.drawText(`PRINTR DEMO DOCUMENT — PAGE ${i}`, {
      x: 50,
      y: 760,
      size: 18,
      font,
      color: rgb(0.04, 0.04, 0.05),
    });
  }
  const bytes = await doc.save();
  await fs.writeFile(filePath, bytes);
}

async function seedDatabase() {
  const now = Date.now();
  const mkTime = (minsAgo) => new Date(now - minsAgo * 60 * 1000).toISOString();

  const orders = [
    {
      id: 'ord_demo_1',
      orderNumber: 'PRN-9408',
      customerPhone: '9876543210',
      totalAmount: 24,
      status: 'COMPLETED',
      createdAt: mkTime(4),
      updatedAt: mkTime(3),
      files: [{ id: 'f1', orderId: 'ord_demo_1', originalName: 'BTech_Project_Thesis_Final.pdf', pageCount: 12 }],
    },
    {
      id: 'ord_demo_2',
      orderNumber: 'PRN-9407',
      customerPhone: '9123456789',
      totalAmount: 40,
      status: 'PRINTING',
      createdAt: mkTime(9),
      updatedAt: mkTime(8),
      files: [{ id: 'f2', orderId: 'ord_demo_2', originalName: 'Architecture_Portfolio_Color.pdf', pageCount: 4 }],
    },
    {
      id: 'ord_demo_3',
      orderNumber: 'PRN-9406',
      customerPhone: '9988776655',
      totalAmount: 10,
      status: 'COMPLETED',
      createdAt: mkTime(18),
      updatedAt: mkTime(17),
      files: [{ id: 'f3', orderId: 'ord_demo_3', originalName: 'Internship_Offer_Letter.pdf', pageCount: 5 }],
    },
    {
      id: 'ord_demo_4',
      orderNumber: 'PRN-9405',
      customerPhone: null,
      totalAmount: 60,
      status: 'COMPLETED',
      createdAt: mkTime(35),
      updatedAt: mkTime(34),
      files: [{ id: 'f4', orderId: 'ord_demo_4', originalName: 'A3_Exhibition_Poster.png', pageCount: 1 }],
    },
    {
      id: 'ord_demo_5',
      orderNumber: 'PRN-9404',
      customerPhone: '9845012345',
      totalAmount: 16,
      status: 'PAID',
      createdAt: mkTime(48),
      updatedAt: mkTime(48),
      files: [{ id: 'f5', orderId: 'ord_demo_5', originalName: 'OS_Lab_Record_Sem6.pdf', pageCount: 8 }],
    },
    {
      id: 'ord_demo_6',
      orderNumber: 'PRN-9403',
      customerPhone: null,
      totalAmount: 6,
      status: 'FAILED',
      createdAt: mkTime(65),
      updatedAt: mkTime(64),
      files: [{ id: 'f6', orderId: 'ord_demo_6', originalName: 'Ticket_Boarding_Pass.pdf', pageCount: 3 }],
    },
  ];

  const printJobs = [
    {
      id: 'job_demo_1',
      orderId: 'ord_demo_1',
      status: 'COMPLETED',
      printerName: 'Canon_LBP2900',
      copies: 1,
      colourMode: 'MONOCHROME',
      paperSize: 'A4',
      duplexMode: 'DUPLEX',
      createdAt: mkTime(4),
      updatedAt: mkTime(3),
    },
    {
      id: 'job_demo_2',
      orderId: 'ord_demo_2',
      status: 'PROCESSING',
      printerName: 'Epson_L3150_Color',
      copies: 1,
      colourMode: 'COLOUR',
      paperSize: 'A4',
      duplexMode: 'SIMPLEX',
      createdAt: mkTime(9),
      updatedAt: mkTime(8),
    },
    {
      id: 'job_demo_3',
      orderId: 'ord_demo_3',
      status: 'COMPLETED',
      printerName: 'Canon_LBP2900',
      copies: 1,
      colourMode: 'MONOCHROME',
      paperSize: 'A4',
      duplexMode: 'SIMPLEX',
      createdAt: mkTime(18),
      updatedAt: mkTime(17),
    },
    {
      id: 'job_demo_4',
      orderId: 'ord_demo_4',
      status: 'COMPLETED',
      printerName: 'HP_DesignJet_A3',
      copies: 3,
      colourMode: 'COLOUR',
      paperSize: 'A3',
      duplexMode: 'SIMPLEX',
      createdAt: mkTime(35),
      updatedAt: mkTime(34),
    },
    {
      id: 'job_demo_5',
      orderId: 'ord_demo_5',
      status: 'PENDING',
      printerName: 'Canon_LBP2900',
      copies: 1,
      colourMode: 'MONOCHROME',
      paperSize: 'A4',
      duplexMode: 'DUPLEX',
      createdAt: mkTime(48),
      updatedAt: mkTime(48),
    },
    {
      id: 'job_demo_6',
      orderId: 'ord_demo_6',
      status: 'FAILED',
      printerName: 'Canon_LBP2900',
      errorLog: 'Paper tray empty — reload A4 tray',
      copies: 1,
      colourMode: 'MONOCHROME',
      paperSize: 'A4',
      duplexMode: 'SIMPLEX',
      createdAt: mkTime(65),
      updatedAt: mkTime(64),
    },
  ];

  const dbData = {
    orders,
    printJobs,
    payments: [],
    agents: [
      {
        id: 'agent_1',
        name: 'Counter MacBook — Canon LBP2900',
        lastSeen: new Date().toISOString(),
        status: 'ONLINE',
      },
    ],
  };

  await fs.writeFile(path.join(ROOT, 'mock_db.json'), JSON.stringify(dbData, null, 2));
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const samplePdfPath = path.join(OUT_DIR, 'BTech_Thesis_Final.pdf');
  await createSamplePdf(samplePdfPath);
  await seedDatabase();

  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    // 1. DESKTOP CAPTURE (1440x900 @ 2x) - Landing Page & Admin Dashboard
    const desktopCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2,
    });
    const page = await desktopCtx.newPage();

    console.log('Capturing Landing Page (/)...');
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(OUT_DIR, 'landing-hero.png') });

    // Scroll to Features & Setup for second landing screenshot
    await page.evaluate(() => window.scrollTo(0, 880));
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT_DIR, 'landing-features.png') });

    await page.evaluate(() => window.scrollTo(0, 1780));
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT_DIR, 'landing-setup.png') });

    // 2. ADMIN DASHBOARD (/admin) - Lock Screen + All 5 Sections
    console.log('Capturing Admin Lock Screen...');
    await page.goto(`${BASE_URL}/admin`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(OUT_DIR, 'admin-lock.png') });

    // Unlock Admin
    await page.fill('input[type="password"]', 'printr-admin');
    await page.click('button[type="submit"]');
    await page.waitForSelector('text=Live Overview', { timeout: 10000 });
    await page.waitForTimeout(1000);
    console.log('Capturing Admin Overview...');
    await page.screenshot({ path: path.join(OUT_DIR, 'admin-overview.png') });

    // Tab 2: Print Queue
    await page.click('button:has-text("Print Queue")');
    await page.waitForTimeout(500);
    console.log('Capturing Admin Queue...');
    await page.screenshot({ path: path.join(OUT_DIR, 'admin-queue.png') });

    // Tab 3: Rates & UPI
    await page.click('button:has-text("Rates & UPI")');
    await page.waitForTimeout(500);
    console.log('Capturing Admin Rates & UPI...');
    await page.screenshot({ path: path.join(OUT_DIR, 'admin-rates.png') });

    // Tab 4: Counter PC Setup
    await page.click('button:has-text("Counter PC Setup")');
    await page.waitForTimeout(500);
    console.log('Capturing Admin Counter PC Setup...');
    await page.screenshot({ path: path.join(OUT_DIR, 'admin-agent.png') });

    // Tab 5: QR Standee
    await page.click('button:has-text("QR Standee")');
    await page.waitForTimeout(1200); // wait for QR image load
    console.log('Capturing Admin QR Standee...');
    await page.screenshot({ path: path.join(OUT_DIR, 'admin-standee.png') });

    await desktopCtx.close();

    // 3. MOBILE CAPTURE (430x932 @ 3x) - Customer Kiosk (/app) Full Live Flow + Mobile Landing
    const mobileCtx = await browser.newContext({
      viewport: { width: 430, height: 932 },
      deviceScaleFactor: 3,
    });
    const mPage = await mobileCtx.newPage();

    console.log('Capturing Kiosk Step 1 (Upload)...');
    await mPage.goto(`${BASE_URL}/app`, { waitUntil: 'networkidle' });
    await mPage.waitForTimeout(700);
    await mPage.screenshot({ path: path.join(OUT_DIR, 'kiosk-1-upload.png') });

    // Upload real PDF
    const fileInput = mPage.locator('input[type="file"]');
    await fileInput.setInputFiles(samplePdfPath);
    await mPage.waitForSelector('text=Print Customization', { timeout: 10000 });
    await mPage.waitForTimeout(500);
    await mPage.screenshot({ path: path.join(OUT_DIR, 'kiosk-2-configure-bw.png') });

    // Select Color + Duplex + 2 Copies for dramatic live pricing demo
    await mPage.click('button:has-text("Full Color")');
    await mPage.click('button:has-text("Double Sided (Duplex)")');
    await mPage.locator('.stepper-btn').nth(1).click();
    await mPage.waitForTimeout(400);
    console.log('Capturing Kiosk Step 2 (Configured Color/Duplex)...');
    await mPage.screenshot({ path: path.join(OUT_DIR, 'kiosk-2-configure-color.png') });

    // Proceed to Payment (UPI QR)
    await mPage.locator('.btn-checkout-primary').scrollIntoViewIfNeeded();
    await mPage.waitForTimeout(300);
    await mPage.screenshot({ path: path.join(OUT_DIR, 'kiosk-2-checkout.png') });
    const [orderRes] = await Promise.all([
      mPage.waitForResponse((r) => r.url().includes('/api/orders') && r.request().method() === 'POST'),
      mPage.click('.btn-checkout-primary'),
    ]);
    console.log('POST /api/orders status:', orderRes.status());
    await mPage.waitForSelector('text=Scan & Pay via UPI', { timeout: 15000 });
    await mPage.waitForTimeout(1800); // wait for QR code image
    console.log('Capturing Kiosk Step 3 (UPI QR Payment)...');
    await mPage.screenshot({ path: path.join(OUT_DIR, 'kiosk-3-payment.png') });

    // Complete Payment -> Status
    await mPage.locator('.btn-verify-payment').scrollIntoViewIfNeeded();
    await mPage.click('.btn-verify-payment');
    await mPage.waitForSelector('text=Live Dispatch Status', { timeout: 15000 });
    await mPage.waitForTimeout(600);
    console.log('Capturing Kiosk Step 4 (Status - Paid/Queued)...');
    await mPage.screenshot({ path: path.join(OUT_DIR, 'kiosk-4-status-paid.png') });

    // Also simulate order moving to COMPLETED in mock_db.json so status updates live!
    const dbRaw = JSON.parse(await fs.readFile(path.join(ROOT, 'mock_db.json'), 'utf-8'));
    if (dbRaw.orders.length > 0) {
      const latestOrder = dbRaw.orders[dbRaw.orders.length - 1];
      latestOrder.status = 'COMPLETED';
      dbRaw.printJobs.forEach((j) => {
        if (j.orderId === latestOrder.id) {
          j.status = 'COMPLETED';
          j.printerName = 'Canon_LBP2900';
        }
      });
      await fs.writeFile(path.join(ROOT, 'mock_db.json'), JSON.stringify(dbRaw, null, 2));
    }
    await mPage.waitForTimeout(3000);
    console.log('Capturing Kiosk Step 4 (Status - Completed)...');
    await mPage.screenshot({ path: path.join(OUT_DIR, 'kiosk-4-status-done.png') });

    // Mobile Landing Page screenshot
    await mPage.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    await mPage.waitForTimeout(600);
    await mPage.screenshot({ path: path.join(OUT_DIR, 'landing-mobile.png') });

    // Re-seed clean database so admin screenshots stay tidy and remove temp PDF
    await fs.unlink(samplePdfPath).catch(() => {});
    console.log('All screenshots captured successfully!');
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
