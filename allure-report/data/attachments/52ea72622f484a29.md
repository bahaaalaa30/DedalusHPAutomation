# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: normalcases\EligibiltyCheck\Eligibility.spec.ts >> eligible patient
- Location: src\tests\normalcases\EligibiltyCheck\Eligibility.spec.ts:7:5

# Error details

```
TimeoutError: page.waitForURL: Timeout 30000ms exceeded.
=========================== logs ===========================
  "networkidle" event fired
  "domcontentloaded" event fired
============================================================
```

# Page snapshot

```yaml
- generic [ref=e6]:
  - generic [ref=e7]: English
  - generic [ref=e14]:
    - generic [ref=e15]: User Login
    - generic [ref=e16]:
      - generic [ref=e17]: Mobile no Login
      - generic [ref=e19]: HIS Login
    - generic [ref=e21]:
      - generic [ref=e22]:
        - generic [ref=e23]:
          - generic [ref=e24]: Enter user name
          - textbox "User ID" [active] [ref=e26]
        - generic [ref=e27]:
          - generic [ref=e28]: Enter your password
          - generic [ref=e29]:
            - textbox "Password" [ref=e30]
            - img [ref=e31] [cursor=pointer]
      - button "Sign in" [disabled] [ref=e32]
      - generic [ref=e33]: Unauthorized use of this system is strictly prohibited
  - paragraph [ref=e35]: Healthplug desktop suite v5.6.5.0 Copyright © 2021, IQVIA. All rights reserved
```

# Test source

```ts
  1  | import path from 'node:path';
  2  | import { test, expect, config } from '../../../fixtures/baseTest';
  3  | import { VisitBookingPage } from '../../../pages/VisitBookingPage';
  4  | import { PatientBMS } from '../../../utils/patientBms';
  5  | import { getRandomPatientId } from '../../../utils/csvDataReader';
  6  | 
  7  | test('eligible patient', async ({ page, loginPage }) => {
  8  |   await page.goto(config.payerUrl, { waitUntil: 'commit' });
> 9  |   await page.waitForURL(/login/, { timeout: 30000 });
     |              ^ TimeoutError: page.waitForURL: Timeout 30000ms exceeded.
  10 |   await expect(page.locator('#user-id')).toBeVisible({ timeout: 30000 });
  11 |   await loginPage.login(config.cmoB6, config.cmoPassword);
  12 |   await expect(page).toHaveURL(/clinicaldiary/, { timeout: 5000 });
  13 |   await page.goto(config.payerVisitBookingUrl, { waitUntil: 'commit' });
  14 |   await expect(page.locator('#clinic-btn')).toBeVisible({ timeout: 30000 });
  15 |   const p = new VisitBookingPage(page);
  16 |   await p.selectPayerFacility();
  17 |   await p.selectPayerClinic();
  18 |   await p.selectPayerDoctor();
  19 |   await p.bookNextAvailableTimeSlot();
  20 |   const id = getRandomPatientId(path.resolve('src/test-data/BMS.csv'));
  21 |   PatientBMS.setPatientId(id);
  22 |   await p.EligibilityCheck(id);
  23 |   await p.selectVisitType2();
  24 |   await p.sendRequestAndWaitForResponse();
  25 | });
  26 | 
  27 | test('non eligible patient', async ({ page, loginPage }) => {
  28 |   await page.goto(config.payerUrl);
  29 |   await loginPage.login(config.cmoB6, config.cmoPassword);
  30 |   await page.goto(config.payerVisitBookingUrl, { waitUntil: 'commit' });
  31 |   await expect(page.locator('#clinic-btn')).toBeVisible({ timeout: 30000 });
  32 |   const p = new VisitBookingPage(page);
  33 |   await p.selectPayerFacility();
  34 |   await p.selectPayerClinic();
  35 |   await p.selectPayerDoctor();
  36 |   await p.bookNextAvailableTimeSlot();
  37 |   const id = getRandomPatientId(path.resolve('src/test-data/NonValidBMS.csv'));
  38 |   PatientBMS.setPatientId(id);
  39 |   await p.NonEligibilityCheck(id);
  40 |   await p.selectVisitType2();
  41 |   await p.sendRequestAndWaitForResponseNoneligible('115');
  42 | });
  43 | 
```