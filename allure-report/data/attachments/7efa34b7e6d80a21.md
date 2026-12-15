# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: normalcases\EligibiltyCheck\Eligibility.spec.ts >> non eligible patient
- Location: src\tests\normalcases\EligibiltyCheck\Eligibility.spec.ts:29:5

# Error details

```
Error: page.goto: Target page, context or browser has been closed
Call log:
  - navigating to "http://100.74.6.62/payer/#/login", waiting until "load"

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
  9  |   await page.waitForURL(/login/, { timeout: 30000 });
  10 |   await expect(page.locator('#user-id')).toBeVisible({ timeout: 30000 });
  11 |   await loginPage.login(config.cmoB6, config.cmoPassword);
  12 |   await loginPage.selectFDRole();
  13 |   await loginPage.continueRole();
  14 |   await expect(page).toHaveURL(/clinicaldiary/, { timeout: 5000 });
  15 |   await page.goto(config.payerVisitBookingUrl, { waitUntil: 'commit' });
  16 |   await expect(page.locator('#clinic-btn')).toBeVisible({ timeout: 30000 });
  17 |   const p = new VisitBookingPage(page);
  18 |   await p.selectPayerFacility();
  19 |   await p.selectPayerClinic();
  20 |   await p.selectPayerDoctor();
  21 |   await p.bookNextAvailableTimeSlot();
  22 |   const id = getRandomPatientId(path.resolve('src/test-data/BMS.csv'));
  23 |   PatientBMS.setPatientId(id);
  24 |   await p.EligibilityCheck(id);
  25 |   await p.selectVisitType2();
  26 |   await p.sendRequestAndWaitForResponse();
  27 | });
  28 | 
  29 | test('non eligible patient', async ({ page, loginPage }) => {
> 30 |   await page.goto(config.payerUrl);
     |              ^ Error: page.goto: Target page, context or browser has been closed
  31 |   await loginPage.login(config.cmoB6, config.cmoPassword);
  32 |   await page.goto(config.payerVisitBookingUrl, { waitUntil: 'commit' });
  33 |   await expect(page.locator('#clinic-btn')).toBeVisible({ timeout: 30000 });
  34 |   const p = new VisitBookingPage(page);
  35 |   await p.selectPayerFacility();
  36 |   await p.selectPayerClinic();
  37 |   await p.selectPayerDoctor();
  38 |   await p.bookNextAvailableTimeSlot();
  39 |   const id = getRandomPatientId(path.resolve('src/test-data/NonValidBMS.csv'));
  40 |   PatientBMS.setPatientId(id);
  41 |   await p.NonEligibilityCheck(id);
  42 |   await p.selectVisitType2();
  43 |   await p.sendRequestAndWaitForResponseNoneligible('115');
  44 | });
  45 | 
```