# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: normalcases\EligibiltyCheck\Eligibility.spec.ts >> non eligible patient
- Location: src\tests\normalcases\EligibiltyCheck\Eligibility.spec.ts:36:5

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
  8  |   PatientBMS.clearCapturedPatient();
  9  |   await page.goto(config.payerUrl, { waitUntil: 'commit' });
  10 |   await page.waitForURL(/login/, { timeout: 30000 });
  11 |   await expect(page.locator('#user-id')).toBeVisible({ timeout: 30000 });
  12 |   await loginPage.login(config.cmoB6, config.cmoPassword);
  13 |   await loginPage.selectFDRole();
  14 |   await loginPage.continueRole();
  15 |   await expect(page).toHaveURL(/clinicaldiary/, { timeout: 5000 });
  16 |   await page.goto(config.payerVisitBookingUrl, { waitUntil: 'commit' });
  17 |   await expect(page.locator('#clinic-btn')).toBeVisible({ timeout: 30000 });
  18 |   const p = new VisitBookingPage(page);
  19 |   await p.selectPayerFacility();
  20 |   await p.selectPayerClinic();
  21 |   await p.selectPayerDoctor();
  22 |   await p.bookNextAvailableTimeSlot();
  23 |   const id = getRandomPatientId(path.resolve('src/test-data/BMS.csv'));
  24 |   PatientBMS.setPatientId(id);
  25 |   await p.EligibilityCheck(id);
  26 |   await p.selectVisitType2();
  27 |   await p.sendRequestAndWaitForResponse();
  28 |   PatientBMS.markEligibilityCompleted();
  29 | 
  30 |   const capturedPatient = PatientBMS.getCapturedPatient();
  31 |   console.log(
  32 |     `✅ Eligibility patient saved for Predetermination: ${capturedPatient.patientName} | ${capturedPatient.patientId}`
  33 |   );
  34 | });
  35 | 
  36 | test('non eligible patient', async ({ page, loginPage }) => {
> 37 |   await page.goto(config.payerUrl);
     |              ^ Error: page.goto: Target page, context or browser has been closed
  38 |   await loginPage.login(config.cmoB6, config.cmoPassword);
  39 |   await page.goto(config.payerVisitBookingUrl, { waitUntil: 'commit' });
  40 |   await loginPage.selectFDRole();
  41 |   await loginPage.continueRole();
  42 |   await expect(page.locator('#clinic-btn')).toBeVisible({ timeout: 30000 });
  43 |   const p = new VisitBookingPage(page);
  44 |   await p.selectPayerFacility();
  45 |   await p.selectPayerClinic();
  46 |   await p.selectPayerDoctor();
  47 |   await p.bookNextAvailableTimeSlot();
  48 |   const id = getRandomPatientId(path.resolve('src/test-data/NonValidBMS.csv'));
  49 |   PatientBMS.setPatientId(id);
  50 |   await p.NonEligibilityCheck(id);
  51 |   await p.selectVisitType2();
  52 |   await p.sendRequestAndWaitForResponseNoneligible('115');
  53 | });
  54 | 
```