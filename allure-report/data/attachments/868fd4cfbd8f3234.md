# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: normalcases\EligibiltyCheck\Eligibility.spec.ts >> non eligible patient
- Location: src\tests\normalcases\EligibiltyCheck\Eligibility.spec.ts:29:5

# Error details

```
TypeError: p.confirmAppointmentAndCreateVisit is not a function
```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e6]:
    - img [ref=e9] [cursor=pointer]
    - img [ref=e12] [cursor=pointer]
  - generic [ref=e14]:
    - generic [ref=e17]:
      - textbox "Search for patients by name/mobile number/ UHID/ Insurance ID" [ref=e20]
      - generic [ref=e21]:
        - generic [ref=e22]:
          - text: Language
          - generic [ref=e23] [cursor=pointer]: English
        - generic [ref=e25]:
          - text: Governance
          - generic [ref=e26] [cursor=pointer]: Port Said
        - generic [ref=e28]:
          - text: Facility
          - generic [ref=e29] [cursor=pointer]: El Arab Center - UAT
        - generic [ref=e31] [cursor=pointer]: TT
    - generic [ref=e37]:
      - generic [ref=e38]:
        - generic [ref=e39] [cursor=pointer]: Family Medicine
        - generic [ref=e42]:
          - textbox "Date" [ref=e44] [cursor=pointer]: Sun, 15 Nov
          - generic [ref=e47] [cursor=pointer]: Actions
          - generic [ref=e48] [cursor=pointer]
      - generic [ref=e50]:
        - generic [ref=e54]:
          - generic [ref=e55]:
            - generic [ref=e56]: Practitioner
            - generic [ref=e57] [cursor=pointer]:
              - generic [ref=e58]: DOCOPD
              - generic [ref=e59]: "44"
              - checkbox [ref=e63]
            - generic [ref=e64] [cursor=pointer]:
              - generic [ref=e65]: IPFORMS
              - generic [ref=e66]: "44"
              - checkbox [ref=e70]
            - generic [ref=e71] [cursor=pointer]:
              - generic [ref=e72]: akbar sherif
              - generic [ref=e73]: "44"
              - checkbox [ref=e77]
            - generic [ref=e78] [cursor=pointer]:
              - generic [ref=e79]: Doctor El Zohour Inpatient 01
              - generic [ref=e80]: "44"
              - checkbox [ref=e84]
            - generic [ref=e85] [cursor=pointer]:
              - generic [ref=e86]: Doctor Out El Arab Center
              - generic [ref=e87]: "44"
              - checkbox [ref=e91]
            - generic [ref=e92] [cursor=pointer]:
              - generic [ref=e93]: MOHAMED EMAD SAYED
              - generic [ref=e94]: "44"
              - checkbox [ref=e98]
            - generic [ref=e99] [cursor=pointer]:
              - generic [ref=e100]: Dr Rajeesh
              - generic [ref=e101]: "44"
              - checkbox [ref=e105]
            - generic [ref=e106] [cursor=pointer]:
              - generic [ref=e107]: Mahmoud Abozaid - A1
              - generic [ref=e108]: "44"
              - checkbox [ref=e112]
            - generic [ref=e113] [cursor=pointer]:
              - generic [ref=e114]: Mai Samir El-Meligy
              - generic [ref=e115]: "134"
              - checkbox [ref=e119]
            - generic [ref=e120] [cursor=pointer]:
              - generic [ref=e121]: Dr Shaimaa Madgy el Sayed
              - generic [ref=e122]: "1"
              - checkbox [ref=e126]
            - generic [ref=e127] [cursor=pointer]:
              - generic [ref=e128]: gu udqd vdpb prkdphg
              - generic [ref=e129]: "9"
              - checkbox [ref=e133]
            - generic [ref=e134] [cursor=pointer]:
              - generic [ref=e135]: Family Doctor
              - generic [ref=e136]: "41"
              - checkbox [checked] [ref=e140]
            - generic [ref=e141] [cursor=pointer]:
              - generic [ref=e142]: Dr Ali Mohamed Ali Mohamed ?sa
              - generic [ref=e143]: "17"
              - checkbox [ref=e147]
            - generic [ref=e148] [cursor=pointer]:
              - generic [ref=e149]: mahitab abdeldayem
              - generic [ref=e150]: "1"
              - checkbox [ref=e154]
            - generic [ref=e155] [cursor=pointer]:
              - generic [ref=e156]: norhan ezzat elsayed hussein
              - generic [ref=e157]: "1"
              - checkbox [ref=e161]
            - generic [ref=e162] [cursor=pointer]:
              - generic [ref=e163]: Dr. Mohamed Rohayem
              - generic [ref=e164]: "29"
              - checkbox [ref=e168]
            - generic [ref=e169] [cursor=pointer]:
              - generic [ref=e170]: Yasmine Mamdoud Mohamed
              - generic [ref=e171]: "44"
              - checkbox [ref=e175]
            - generic [ref=e176] [cursor=pointer]:
              - generic [ref=e177]: Mohamed Fathy Rohayem
              - generic [ref=e178]: "29"
              - checkbox [ref=e182]
            - generic [ref=e183] [cursor=pointer]:
              - generic [ref=e184]: test99
              - generic [ref=e185]: "2"
              - checkbox [ref=e189]
          - generic [ref=e190]:
            - generic [ref=e191]: Visit type
            - generic [ref=e192] [cursor=pointer]:
              - generic [ref=e195]: Annual Check-Up
              - generic [ref=e196]: "1"
              - checkbox [ref=e200]
            - generic [ref=e201] [cursor=pointer]:
              - generic [ref=e204]: Student Check Up Visit
              - generic [ref=e205]: "4"
              - checkbox [ref=e209]
            - generic [ref=e210] [cursor=pointer]:
              - generic [ref=e213]: New
              - generic [ref=e214]: "2"
              - checkbox [ref=e218]
          - generic [ref=e219]:
            - generic [ref=e220]: Visit status
            - generic [ref=e221] [cursor=pointer]:
              - generic [ref=e224]: Yet to arrive
              - generic [ref=e225]: "1"
              - checkbox [ref=e229]
            - generic [ref=e230] [cursor=pointer]:
              - generic [ref=e233]: Checked in
              - generic [ref=e234]: "6"
              - checkbox [ref=e238]
            - generic [ref=e239] [cursor=pointer]:
              - generic [ref=e242]: Checked out
              - generic [ref=e243]: "0"
              - checkbox [ref=e247]
        - generic [ref=e252]:
          - generic [ref=e253]: Family Doctor
          - generic [ref=e259]:
            - generic [ref=e260]: 10 am
            - generic [ref=e276] [cursor=pointer]:
              - generic [ref=e278]: يوسف اسلام متولى غريب السقا
              - generic [ref=e279]: A100067537
            - generic [ref=e280]:
              - generic [ref=e281]: 11 am
              - generic [ref=e287] [cursor=pointer]:
                - generic [ref=e289]: مالك هيثم ابراهيم ابراهيم الناغى
                - generic [ref=e290]: A100051859
            - generic [ref=e297] [cursor=pointer]:
              - generic [ref=e299]: معاذ يوسف محمد السيد الغزناوى
              - generic [ref=e300]: A100064466
            - generic [ref=e307]: 12 pm
            - generic [ref=e320] [cursor=pointer]:
              - generic [ref=e322]: محمد جابر عبده حسانين
              - generic [ref=e323]: A100056437
            - generic [ref=e330] [cursor=pointer]:
              - generic [ref=e332]: ناريمان كامل محمد احمد الكنانى
              - generic [ref=e333]: A100061152
            - generic [ref=e334]:
              - generic [ref=e335]: 01 pm
              - generic [ref=e341] [cursor=pointer]:
                - generic [ref=e343]: عمار محمود مرعى العدل السيد
                - generic [ref=e344]: A100058437
            - generic [ref=e357] [cursor=pointer]:
              - generic [ref=e359]: ياسر محمد محمد ندا
              - generic [ref=e360]: C100038749
            - generic [ref=e361]: 02 pm
            - generic [ref=e374]: 03 pm
            - generic [ref=e387]: 04 pm
            - generic [ref=e400]: 05 pm
            - generic [ref=e413]: 06 pm
            - generic [ref=e426]: 07 pm
            - generic [ref=e439]: 08 pm
            - generic [ref=e452]: 09 pm
            - generic [ref=e465]: 10 pm
            - generic [ref=e478]: 11 pm
    - generic [ref=e490]:
      - generic [ref=e491]:
        - paragraph [ref=e492]: Choose Visit type
        - generic [ref=e493] [cursor=pointer]
      - generic [ref=e494]:
        - generic [ref=e495] [cursor=pointer]:
          - radio "Annual Check Up" [ref=e496]
          - generic [ref=e497]: Annual Check Up
        - generic [ref=e498] [cursor=pointer]:
          - radio "Followup" [ref=e499]
          - generic [ref=e500]: Followup
        - generic [ref=e501] [cursor=pointer]:
          - radio "Haj Checkup" [ref=e502]
          - generic [ref=e503]: Haj Checkup
        - generic [ref=e504] [cursor=pointer]:
          - radio "New" [ref=e505]
          - generic [ref=e506]: New
        - generic [ref=e507] [cursor=pointer]:
          - radio "Student Followu" [ref=e508]
          - generic [ref=e509]: Student Followu
        - generic [ref=e510] [cursor=pointer]:
          - radio "Student Visit" [ref=e511]
          - generic [ref=e512]: Student Visit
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
  30 |   await page.goto(config.payerUrl);
  31 |   await loginPage.login(config.cmoB6, config.cmoPassword);
  32 |   await page.goto(config.payerVisitBookingUrl, { waitUntil: 'commit' });
  33 |   await loginPage.selectFDRole();
  34 |   await loginPage.continueRole();
  35 |   await expect(page.locator('#clinic-btn')).toBeVisible({ timeout: 30000 });
  36 |   const p = new VisitBookingPage(page);
  37 |   await p.selectPayerFacility();
  38 |   await p.selectPayerClinic();
  39 |   await p.selectPayerDoctor();
  40 |   await p.bookNextAvailableTimeSlot();
  41 |   const id = getRandomPatientId(path.resolve('src/test-data/NonValidBMS.csv'));
  42 |   PatientBMS.setPatientId(id);
> 43 |   await p.confirmAppointmentAndCreateVisit();
     |           ^ TypeError: p.confirmAppointmentAndCreateVisit is not a function
  44 |   await p.NonEligibilityCheck(id);
  45 |   await p.selectVisitType2();
  46 |   await p.sendRequestAndWaitForResponseNoneligible('115');
  47 | });
  48 | 
```