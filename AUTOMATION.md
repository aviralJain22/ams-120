# AMS360 — Automation Script Guide

This document covers the exact steps to automate:
1. Reaching the **Renew** button on the Policy List page
2. Clicking it to open the secure popup window
3. Clicking the **Close Window** button inside the popup

---

## Prerequisites

| Requirement | Version |
|---|---|
| Node.js | ≥ 18.x |
| AMS360 dev server | Running at `http://localhost:5173` |
| Playwright | Installed via steps below |

---

## Step 1 — Start the AMS360 Dev Server

Open a terminal in the project root and run:

```bash
npm run dev
```

Keep this terminal running. The app will be available at `http://localhost:5173`.

---

## Step 2 — Install Playwright

In a **separate** terminal (still inside the AMS360 project folder):

```bash
npm install --save-dev @playwright/test
npx playwright install chromium
```

---

## Step 3 — Create the Automation Script

Create a file named `renew-flow.spec.js` in the project root:

```javascript
// renew-flow.spec.js
const { chromium } = require('@playwright/test');

(async () => {
  // ── 1. Launch browser (visible window) ──────────────────────────────────
  const browser = await chromium.launch({
    headless: false,           // set true to run silently
    slowMo: 600,               // ms delay between each action (easier to watch)
  });

  const context = await browser.newContext();
  const page    = await context.newPage();

  // ── 2. Open the portal home page ────────────────────────────────────────
  await page.goto('http://localhost:5173');
  console.log('[1] Home page loaded');

  // ── 3. Click the "Customers" button in the top nav ──────────────────────
  await page.click('button:has-text("Customers")');
  await page.waitForURL('**/customers');
  console.log('[2] Navigated to Customer Search');

  // ── 4. Select the first client from the list ────────────────────────────
  //    (The search input is empty by default, so all clients are shown.)
  //    We click the first client card.
  const firstCard = page.locator('button').filter({ hasText: 'Active' }).first();
  await firstCard.waitFor({ state: 'visible' });
  await firstCard.click();
  await page.waitForURL('**/policies');
  console.log('[3] Policy List page loaded');

  // ── 5. Wait for the sticky sub-header to appear ─────────────────────────
  //    The sub-header contains: Renew | Endorse | Copy | Cancel | Print
  const renewBtn = page.locator('button:has-text("Renew")').first();
  await renewBtn.waitFor({ state: 'visible' });
  console.log('[4] Renew button is visible in the sub-header');

  // ── 6. Click "Renew" — this triggers window.open() ──────────────────────
  //    Playwright captures the new popup via waitForEvent('popup').
  const [popup] = await Promise.all([
    page.waitForEvent('popup'),   // listen for the new window BEFORE clicking
    renewBtn.click(),
  ]);
  console.log('[5] Secure popup window opened');

  // ── 7. Wait for the popup content to be fully written ───────────────────
  //    The popup uses document.write(), so we wait for domcontentloaded.
  await popup.waitForLoadState('domcontentloaded');
  console.log('[6] Popup content rendered');

  // ── 8. Verify popup contains expected sections (optional sanity check) ───
  await popup.waitForSelector('text=Policy Summary');
  await popup.waitForSelector('text=Payment Information');
  console.log('[7] Popup sections verified');

  // ── 9. Click the "Close Window" button inside the popup ─────────────────
  const closeBtn = popup.locator('button:has-text("Close Window")');
  await closeBtn.waitFor({ state: 'visible' });
  await closeBtn.click();
  console.log('[8] Close Window button clicked — popup closed');

  // ── 10. Confirm the popup is gone ───────────────────────────────────────
  await popup.waitForEvent('close').catch(() => {});
  console.log('[9] Popup confirmed closed');

  // ── 11. Close the browser ───────────────────────────────────────────────
  await browser.close();
  console.log('[10] Browser closed — script complete');
})();
```

---

## Step 4 — Run the Script

```bash
node renew-flow.spec.js
```

Expected terminal output:

```
[1] Home page loaded
[2] Navigated to Customer Search
[3] Policy List page loaded
[4] Renew button is visible in the sub-header
[5] Secure popup window opened
[6] Popup content rendered
[7] Popup sections verified
[8] Close Window button clicked — popup closed
[9] Popup confirmed closed
[10] Browser closed — script complete
```

---

## Manual Navigation — Step-by-Step (No Script)

If you want to follow the same flow manually in the browser:

| Step | Action | Result |
|---|---|---|
| 1 | Open `http://localhost:5173` | AMS360 dashboard loads |
| 2 | Click **Customers** in the top-right nav | Customer Search page opens |
| 3 | Type a name (e.g. `Raj`) or leave blank to see all clients | Client cards appear |
| 4 | Click any client card | Policy List page opens |
| 5 | Look at the sticky bar just below the top nav | Buttons: **Renew**, Endorse, Copy, Cancel, Print |
| 6 | Click **Renew** | A secure popup window (780×620) opens |
| 7 | Review the popup: Policy Summary, Client Info, Payment Info, Renewal Confirmation | — |
| 8 | Click **Close Window** at the bottom of the popup | Popup closes |

---

## Targeting a Specific Client

To open a specific client instead of the first result, replace step 4 in the script:

```javascript
// Search for a specific client by name
await page.fill('input[placeholder*="Search"]', 'Priya');

// Then click the matching card
const card = page.locator('button').filter({ hasText: 'Priya Sharma' });
await card.click();
```

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `Popup blocked` alert appears | Allow popups for `localhost` in your browser settings |
| `waiting for selector` timeout | Make sure the dev server is running on port 5173 |
| Popup content shows `Access Restricted` | Do not have DevTools open when running the script |
| `Cannot find module '@playwright/test'` | Run `npm install --save-dev @playwright/test` again |
