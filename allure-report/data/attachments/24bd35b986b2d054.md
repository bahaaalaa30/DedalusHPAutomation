# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: normalcases\EligibiltyCheck\Predetermination.spec.ts >> FullPredOrder
- Location: src\tests\normalcases\EligibiltyCheck\Predetermination.spec.ts:26:5

# Error details

```
ReferenceError: VisitBookingPage is not defined
```

# Page snapshot

```yaml
- generic [ref=e2]:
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
          - generic [ref=e39] [cursor=pointer]: Select clinic
          - generic [ref=e42]:
            - textbox "Date" [ref=e44] [cursor=pointer]: Mon, 23 Nov
            - generic [ref=e47] [cursor=pointer]: Actions
            - generic [ref=e48] [cursor=pointer]
        - generic [ref=e58]:
          - generic [ref=e59]: No results found
          - generic [ref=e60]: Your search results not found
  - paragraph [ref=e66]: Login Successfull
```

# Test source

```ts
  1  | import { test, expect, config } from '../../../fixtures/baseTest';
  2  | import { PractitionerPage } from '../../../pages/PractitionerPage';
  3  | import { PatientBMS } from '../../../utils/patientBms';
  4  | 
  5  | test('predetermination orders', async ({ page, loginPage }) => {
  6  |   const patient = PatientBMS.getCapturedPatient();
  7  |   console.log(
  8  |     `🔎 Predetermination patient: ${patient.patientName} | ${patient.patientId} | BMS: ${patient.bms}`
  9  |   );
  10 |   await page.goto(config.payerUrl, { waitUntil: 'commit' });
  11 |   await expect(page.locator('#user-id')).toBeVisible({ timeout: 30000 });
  12 |   await loginPage.login(config.AlArabDoctorUserName, config.AlArabDoctorPassword);
  13 |   const practitioner = new PractitionerPage(page);
  14 |   await practitioner.selectPatient(patient.patientName, patient.patientId);
  15 |   //await practitioner.startConsultation();
  16 |   await practitioner.selectPhysicianOrderFormUHI();
  17 |   await practitioner.selectAcuteHeadacheDiagnosis();
  18 |   await practitioner.completeAcuteHeadacheDiagnosisDetails();
  19 |   await practitioner.recordAcuteHeadacheDiagnosis();
  20 |   await practitioner.selectCBCLabOrder();
  21 |   await practitioner.selectCTOfLarynxRadiologyOrder();
  22 |   await practitioner.selectCLOPAM2mgPrescriptionOrder();
  23 |   await practitioner.submitPredeterminationOrdersToPayer();
  24 | });
  25 | 
  26 | test('FullPredOrder', async ({ page, loginPage }) => {
  27 |   // Step 1: Run the complete Eligible Patient flow and capture its patient data.
  28 |   PatientBMS.clearCapturedPatient();
  29 | 
  30 |   await page.goto(config.payerUrl, { waitUntil: 'commit' });
  31 |   await page.waitForURL(/login/, { timeout: 30000 });
  32 |   await expect(page.locator('#user-id')).toBeVisible({ timeout: 30000 });
  33 |   await loginPage.login(config.cmoB6, config.cmoPassword);
  34 |   await loginPage.selectFDRole();
  35 |   await loginPage.continueRole();
  36 |   await expect(page).toHaveURL(/clinicaldiary/, { timeout: 5000 });
  37 | 
  38 |   await page.goto(config.payerVisitBookingUrl, { waitUntil: 'commit' });
  39 |   await expect(page.locator('#clinic-btn')).toBeVisible({ timeout: 30000 });
  40 | 
> 41 |   const visitBooking = new VisitBookingPage(page);
     |                        ^ ReferenceError: VisitBookingPage is not defined
  42 |   await visitBooking.selectPayerFacility();
  43 |   await visitBooking.selectPayerClinic();
  44 |   await visitBooking.selectPayerDoctor();
  45 |   await visitBooking.bookNextAvailableTimeSlot();
  46 | 
  47 |   const patientId = getRandomPatientId(path.resolve('src/test-data/BMS.csv'));
  48 |   PatientBMS.setPatientId(patientId);
  49 |   await visitBooking.EligibilityCheck(patientId);
  50 |   await visitBooking.selectVisitType2();
  51 |   await visitBooking.sendRequestAndWaitForResponse();
  52 |   PatientBMS.markEligibilityCompleted();
  53 | 
  54 |   // Step 2: Continue with Predetermination Orders using the captured eligible patient.
  55 |   const patient = PatientBMS.getCapturedPatient();
  56 |   console.log(
  57 |     `🔎 Full Predetermination patient: ${patient.patientName} | ${patient.patientId} | BMS: ${patient.bms}`
  58 |   );
  59 | 
  60 |   await page.goto(config.payerUrl, { waitUntil: 'commit' });
  61 |   await expect(page.locator('#user-id')).toBeVisible({ timeout: 30000 });
  62 |   await loginPage.login(config.AlArabDoctorUserName, config.AlArabDoctorPassword);
  63 | 
  64 |   const practitioner = new PractitionerPage(page);
  65 |   await practitioner.selectPatient(patient.patientName, patient.patientId);
  66 |   //await practitioner.startConsultation();
  67 |   await practitioner.selectPhysicianOrderFormUHI();
  68 |   await practitioner.selectAcuteHeadacheDiagnosis();
  69 |   await practitioner.completeAcuteHeadacheDiagnosisDetails();
  70 |   await practitioner.recordAcuteHeadacheDiagnosis();
  71 |   await practitioner.selectCBCLabOrder();
  72 |   await practitioner.selectCTOfLarynxRadiologyOrder();
  73 |   await practitioner.selectCLOPAM2mgPrescriptionOrder();
  74 |   await practitioner.submitPredeterminationOrdersToPayer();
  75 | });
  76 | 
```