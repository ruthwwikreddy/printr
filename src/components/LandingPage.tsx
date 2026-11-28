'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './LandingPage.module.css';

const GITHUB_URL = 'https://github.com/ruthwwikreddy/printr';
const PORTFOLIO_URL = 'https://ruthwikreddy.live';

const FAQS = [
  {
    q: 'Is Printr free?',
    a: 'Yes. Printr is MIT licensed and open source on GitHub. You can host, modify, and run it for free.',
  },
  {
    q: 'Do customers need an app?',
    a: 'No. The QR code opens the web kiosk directly in their phone browser. No signup or download needed.',
  },
  {
    q: 'Which payment methods work?',
    a: 'Any Indian UPI app (GPay, PhonePe, Paytm, BHIM) via a dynamic QR generated for your shop VPA.',
  },
  {
    q: 'Does it need the internet to print?',
    a: 'If hosted online (e.g., Vercel), yes. You can also run it offline on a local LAN PC in your shop.',
  },
];

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaqs, setOpenFaqs] = useState<Record<number, boolean>>({ 0: true });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1500);
    } catch {
      // Clipboard API may be unavailable in insecure contexts
    }
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className={styles.page}>
      {/* Floating Navigation */}
      <div className={styles.navWrap}>
        <nav className={styles.navbar}>
          <a href="#" className={styles.brand}>
            Printr
          </a>

          <div className={styles.navLinks}>
            <a href="#how">How it works</a>
            <a href="#features">Features</a>
            <a href="#setup">Setup</a>
            <a href="#faq">FAQ</a>
            <Link href="/admin">Shop Admin</Link>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>

          <div className={styles.navRight}>
            <Link href="/admin" className={`${styles.btn} ${styles.btnWhite} ${styles.btnPill}`}>
              Admin
            </Link>
            <Link href="/app" className={`${styles.btn} ${styles.btnBlack} ${styles.btnPill}`}>
              Kiosk
            </Link>
            <button
              type="button"
              className={styles.menuBtn}
              onClick={() => setMenuOpen((v) => !v)}
            >
              Menu
            </button>
          </div>
        </nav>

        <div className={`${styles.mobileDrawer} ${menuOpen ? styles.mobileDrawerOpen : ''}`}>
          <a href="#how" onClick={() => setMenuOpen(false)}>
            How it works
          </a>
          <a href="#features" onClick={() => setMenuOpen(false)}>
            Features
          </a>
          <a href="#setup" onClick={() => setMenuOpen(false)}>
            Setup
          </a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>
            FAQ
          </a>
          <Link href="/admin" onClick={() => setMenuOpen(false)}>
            Shop Admin
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            GitHub
          </a>
        </div>
      </div>

      {/* Hero */}
      <section className={`${styles.section} ${styles.hero}`}>
        <div className={styles.container}>
          <div className={styles.tag}>v1.0 · MIT License · Free &amp; Open Source</div>
          <h1>Turn any printer into a self-service kiosk.</h1>
          <p className={styles.lead}>
            Customers scan a QR code at your counter, upload files from their phone, pay via UPI,
            and collect their prints. Works on Windows, macOS, and Linux.
          </p>

          <div className={styles.actions}>
            <Link href="/app" className={`${styles.btn} ${styles.btnBlack}`}>
              Open Customer Kiosk
            </Link>
            <Link href="/admin" className={`${styles.btn} ${styles.btnWhite}`}>
              Shop Admin
            </Link>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.btn} ${styles.btnWhite}`}
            >
              GitHub
            </a>
          </div>

          <div className={styles.terminal}>
            <div className={styles.terminalBar}>
              <span>Print Agent (Windows / macOS / Linux)</span>
              <button
                type="button"
                className={styles.copyBtn}
                onClick={() =>
                  handleCopy(
                    'hero',
                    'git clone https://github.com/ruthwwikreddy/printr.git && cd printr && npm run agent'
                  )
                }
              >
                {copiedKey === 'hero' ? 'Copied' : 'Copy'}
              </button>
            </div>
            <div className={styles.terminalBody}>
              <div>
                $ git clone https://github.com/ruthwwikreddy/printr.git &amp;&amp; cd printr
                &amp;&amp; npm run agent
              </div>
              <div>[10:30:01] Starting print agent...</div>
              <div>[10:30:02] Printers found: HP_DeskJet_3540, Canon_LBP2900, Epson_L3150</div>
              <div>[10:30:15] ORDER #PRN-9402: Paid INR 12.00 via UPI</div>
              <div>[10:30:16] Printing 6 pages (A4, B&amp;W, Duplex) -&gt; Canon_LBP2900</div>
              <div>[10:30:18] Done.</div>
            </div>
          </div>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <strong>&lt; 2s</strong>
              <span>Dispatch time</span>
            </div>
            <div className={styles.stat}>
              <strong>0%</strong>
              <span>Platform fee</span>
            </div>
            <div className={styles.stat}>
              <strong>No app</strong>
              <span>Runs in phone browser</span>
            </div>
            <div className={styles.stat}>
              <strong>MIT</strong>
              <span>Self-hosted &amp; free</span>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className={styles.section}>
        <div className={styles.container}>
          <h2>How it works</h2>
          <p className={styles.sub}>
            Four steps for the customer. Nothing for the shop owner to touch.
          </p>

          <div className={styles.grid4}>
            <div className={styles.card}>
              <h3>1. Scan QR</h3>
              <p>Customer scans the counter QR standee. Opens straight in the browser.</p>
            </div>
            <div className={styles.card}>
              <h3>2. Upload &amp; choose</h3>
              <p>
                Upload PDF, JPG, or PNG (up to 50MB). Pick copies, colour, A4/A3, and duplex.
              </p>
            </div>
            <div className={styles.card}>
              <h3>3. Pay with UPI</h3>
              <p>
                Price is calculated from your rate card. Customer pays directly to your UPI VPA.
              </p>
            </div>
            <div className={styles.card}>
              <h3>4. Collect prints</h3>
              <p>The counter PC prints the job automatically in seconds.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className={styles.section}>
        <div className={styles.container}>
          <h2>Features</h2>
          <p className={styles.sub}>No pendrives, no WhatsApp transfers, no manual billing.</p>

          <div className={styles.grid3}>
            <div className={styles.card}>
              <h3>Direct UPI payments</h3>
              <p>Money goes straight to your bank VPA with zero commission or gateway delays.</p>
            </div>
            <div className={styles.card}>
              <h3>Works with any printer</h3>
              <p>Supports HP, Canon, Epson, Brother, Xerox, and Ricoh via Windows or CUPS.</p>
            </div>
            <div className={styles.card}>
              <h3>Admin panel (/admin)</h3>
              <p>Password-protected dashboard for rates, UPI VPA, live queue, and revenue.</p>
            </div>
            <div className={styles.card}>
              <h3>Printable QR standee</h3>
              <p>
                Generate an A4 standee with your shop name, rates, and QR code in one click.
              </p>
            </div>
            <div className={styles.card}>
              <h3>Auto page count</h3>
              <p>
                Counts PDF pages and page ranges like <code>1-4,8</code> accurately before payment.
              </p>
            </div>
            <div className={styles.card}>
              <h3>Auto file cleanup</h3>
              <p>Uploaded files are automatically deleted after 24 hours.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stack & OS */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2>Tech &amp; OS Support</h2>
          <p className={styles.sub}>
            Built with Next.js 14, TypeScript, pdf-lib, Node.js, and optional Cloud Firestore.
          </p>

          <div className={styles.grid2}>
            <div className={styles.card}>
              <div className={styles.cardHeaderRow}>
                <h3>Windows 10 / 11 / Server</h3>
                <span className={styles.platformBadge}>PowerShell</span>
              </div>
              <p>
                Uses PowerShell / SumatraPDF. Double-click <code>start-windows.bat</code> to run.
              </p>
              <div className={styles.cmdLine}>
                <span className={styles.cmdText}>
                  set BACKEND_URL=https://print.yourshop.com &amp;&amp; node print-agent\agent.js
                </span>
                <button
                  type="button"
                  className={styles.copyBtn}
                  onClick={() =>
                    handleCopy(
                      'win',
                      'set BACKEND_URL=https://print.yourshop.com && node print-agent\\agent.js'
                    )
                  }
                >
                  {copiedKey === 'win' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.cardHeaderRow}>
                <h3>macOS, Linux &amp; Raspberry Pi</h3>
                <span className={styles.platformBadge}>CUPS (lp)</span>
              </div>
              <p>
                Uses native CUPS (<code>lp</code>) with automatic paper size, colour, and duplex
                options.
              </p>
              <div className={styles.cmdLine}>
                <span className={styles.cmdText}>
                  BACKEND_URL=&quot;https://print.yourshop.com&quot; ./print-agent/start-mac-linux.sh
                </span>
                <button
                  type="button"
                  className={styles.copyBtn}
                  onClick={() =>
                    handleCopy(
                      'unix',
                      'BACKEND_URL="https://print.yourshop.com" ./print-agent/start-mac-linux.sh'
                    )
                  }
                >
                  {copiedKey === 'unix' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Setup */}
      <section id="setup" className={styles.section}>
        <div className={styles.container}>
          <h2>Self-host in 5 minutes</h2>
          <p className={styles.sub}>Requires Node.js 18+.</p>

          <div className={styles.steps}>
            <div className={styles.card}>
              <h3>1. Clone and run locally</h3>
              <div className={styles.cmdLine}>
                <span className={styles.cmdText}>
                  git clone https://github.com/ruthwwikreddy/printr.git &amp;&amp; cd printr
                  &amp;&amp; npm install &amp;&amp; npm run dev
                </span>
                <button
                  type="button"
                  className={styles.copyBtn}
                  onClick={() =>
                    handleCopy(
                      'step1',
                      'git clone https://github.com/ruthwwikreddy/printr.git && cd printr && npm install && npm run dev'
                    )
                  }
                >
                  {copiedKey === 'step1' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div className={styles.card}>
              <h3>2. Deploy the web app</h3>
              <p>
                Deploy to Vercel, Netlify, or a VPS. Set <code>ADMIN_PASSWORD</code> and{' '}
                <code>PRINT_AGENT_AUTH_SECRET</code>.
              </p>
            </div>

            <div className={styles.card}>
              <h3>3. Configure in /admin</h3>
              <p>
                Log in to <code>/admin</code> and set your shop name, UPI VPA, and per-page rates.
              </p>
            </div>

            <div className={styles.card}>
              <h3>4. Start the counter agent</h3>
              <p>Run the agent on the PC plugged into your printer and keep it alive with PM2:</p>
              <div className={styles.cmdLine}>
                <span>
                  npm install -g pm2 &amp;&amp; pm2 start ecosystem.config.js &amp;&amp; pm2 save
                  &amp;&amp; pm2 startup
                </span>
                <button
                  type="button"
                  className={styles.copyBtn}
                  onClick={() =>
                    handleCopy(
                      'step4',
                      'npm install -g pm2 && pm2 start ecosystem.config.js && pm2 save && pm2 startup'
                    )
                  }
                >
                  {copiedKey === 'step4' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div className={styles.card}>
              <h3>5. Print the standee</h3>
              <p>
                Open Counter QR Standee inside <code>/admin</code>, print it on A4, and place it on
                your counter.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={styles.section}>
        <div className={styles.container}>
          <h2>FAQ</h2>
          <p className={styles.sub}>Common questions before setting up Printr.</p>

          <div className={styles.faqList}>
            {FAQS.map((item, idx) => {
              const isOpen = !!openFaqs[idx];
              return (
                <div
                  key={item.q}
                  className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ''}`}
                >
                  <button
                    type="button"
                    className={styles.faqQ}
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <span>{isOpen ? '−' : '+'}</span>
                  </button>
                  <div className={styles.faqA}>{item.a}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={`${styles.container} ${styles.footerInner}`}>
          <div>
            <strong>Printr</strong> — By{' '}
            <a
              href={PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'underline' }}
            >
              Ruthwik Reddy
            </a>
            . MIT License.
          </div>
          <div className={styles.footerLinks}>
            <Link href="/app">Customer Kiosk</Link>
            <Link href="/admin">Shop Admin</Link>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">
              Portfolio
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
