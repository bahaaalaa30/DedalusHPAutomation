# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: normalcases\EligibiltyCheck\Eligibility.spec.ts >> eligible patient
- Location: src\tests\normalcases\EligibiltyCheck\Eligibility.spec.ts:7:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /clinicaldiary/
Received string:  "http://100.74.6.62/payer/#/login"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × locator resolved to <html lang="en" dir="ltr">…</html>
       - unexpected value "http://100.74.6.62/payer/#/login"

```

```yaml
- text: English
- img
- text: User Login Mobile no Login HIS Login C
- heading "CMOB6" [level=2]
- paragraph: cmob6
- img
- text: Enter your password
- textbox "Password": egy123
- img
- button "Sign in"
- text: Unauthorized use of this system is strictly prohibited
- paragraph: Healthplug desktop suite v5.6.5.0 Copyright © 2021, IQVIA. All rights reserved
- paragraph: Login Successfull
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
> 12 |   await expect(page).toHaveURL(/clinicaldiary/, { timeout: 5000 });
     |                      ^ Error: expect(page).toHaveURL(expected) failed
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