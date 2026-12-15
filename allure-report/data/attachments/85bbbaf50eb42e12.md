# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: normalcases\EligibiltyCheck\Predetermination.spec.ts >> predetermination orders
- Location: src\tests\normalcases\EligibiltyCheck\Predetermination.spec.ts:4:5

# Error details

```
TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('div.start-consult-dialog button.primary-button') to be visible

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e6]:
    - img [ref=e9] [cursor=pointer]
    - img [ref=e12] [cursor=pointer]
    - img [ref=e15] [cursor=pointer]
    - img [ref=e18] [cursor=pointer]
    - generic [ref=e20] [cursor=pointer]
  - generic [ref=e23]:
    - generic [ref=e26]:
      - textbox "Search for patients by name/mobile number/ UHID/ Insurance ID" [ref=e29]
      - generic [ref=e30]:
        - generic [ref=e31]:
          - text: Language
          - generic [ref=e32] [cursor=pointer]: English
        - generic [ref=e34]:
          - text: Governance
          - generic [ref=e35] [cursor=pointer]: Port Said
        - generic [ref=e37]:
          - text: Facility
          - generic [ref=e38] [cursor=pointer]: El Arab Center - UAT
        - generic [ref=e40] [cursor=pointer]: FD
    - generic [ref=e46]:
      - generic [ref=e47]:
        - generic [ref=e50]:
          - generic [ref=e51]: اا
          - generic [ref=e52]:
            - paragraph [ref=e53]: ابراهيم احمد ابراهيم محمد عبدالله 26Y Male
            - paragraph [ref=e54]: A100054347
        - generic [ref=e57]:
          - generic [ref=e58] [cursor=pointer]
          - generic [ref=e60] [cursor=pointer]: New Documents
      - generic [ref=e63]:
        - generic [ref=e69]:
          - generic [ref=e70]:
            - text: Reports
            - img [ref=e72] [cursor=pointer]
          - generic [ref=e77]:
            - generic [ref=e78]: No Clinical reports
            - generic [ref=e79]: No clinical reports for this patient
          - generic [ref=e82]:
            - generic [ref=e83]:
              - generic [ref=e84] [cursor=pointer]
              - generic [ref=e86] [cursor=pointer]
            - generic [ref=e88] [cursor=pointer]: 10 ▾
        - generic [ref=e96]:
          - generic [ref=e97]:
            - text: Clinical Profile
            - img [ref=e99] [cursor=pointer]
          - generic [ref=e103]:
            - generic [ref=e104]: No Clinical records
            - generic [ref=e105]: No clinical records for this patient
        - generic [ref=e112]:
          - generic [ref=e113]:
            - text: Recent Order
            - img [ref=e115] [cursor=pointer]
          - generic [ref=e116]:
            - generic [ref=e117]:
              - generic [ref=e119]:
                - text: Placed
                - generic [ref=e120]: "0"
              - generic [ref=e123]:
                - text: Completed
                - generic [ref=e124]: "0"
              - generic [ref=e127]:
                - text: Pending
                - generic [ref=e128]: "0"
            - separator [ref=e130]
            - generic [ref=e131]: Recent Orders
            - generic [ref=e135]:
              - generic [ref=e136]: No orders
              - generic [ref=e137]: No orders for this patient
          - generic [ref=e140]:
            - generic [ref=e141]:
              - generic [ref=e142] [cursor=pointer]
              - generic [ref=e144] [cursor=pointer]
            - generic [ref=e146] [cursor=pointer]: 10 ▾
        - generic [ref=e154]:
          - generic [ref=e155]:
            - text: Medications
            - img [ref=e157] [cursor=pointer]
          - generic [ref=e158]:
            - generic [ref=e159]: Show discontinue drugs
            - generic [ref=e161] [cursor=pointer]
          - generic [ref=e167]:
            - generic [ref=e168]:
              - generic [ref=e169] [cursor=pointer]
              - generic [ref=e171] [cursor=pointer]:
                - generic [ref=e172]: "1"
                - generic [ref=e174]: "2"
                - generic [ref=e176]: "3"
                - generic [ref=e178]: "4"
                - text: ...
              - generic [ref=e180] [cursor=pointer]: NaN
              - generic [ref=e183] [cursor=pointer]
            - generic [ref=e185] [cursor=pointer]: 10 ▾
        - generic [ref=e193]:
          - generic [ref=e194]:
            - text: Visit Summary
            - img [ref=e196] [cursor=pointer]
          - generic [ref=e199]:
            - generic [ref=e200]:
              - generic [ref=e202]:
                - text: IP Visit
                - generic [ref=e203]: "0"
              - generic [ref=e206]:
                - text: OP Visit
                - generic [ref=e207]: "1"
              - generic [ref=e210]:
                - text: Emergency
                - generic [ref=e211]: "0"
            - generic [ref=e213]:
              - generic [ref=e214]: Previous visits
              - generic [ref=e215] [cursor=pointer]:
                - generic [ref=e216]: Nov 15 2026
                - generic [ref=e218]:
                  - generic [ref=e219]:
                    - paragraph [ref=e220]: Family Doctor
                    - paragraph [ref=e221]: Family Medicine Splty
                  - paragraph [ref=e222]:
                    - text: No reports available
                    - generic [ref=e223]: 03:24 pm
          - generic [ref=e226]:
            - generic [ref=e227]:
              - generic [ref=e228] [cursor=pointer]
              - generic [ref=e230] [cursor=pointer]: "1"
              - generic [ref=e233] [cursor=pointer]
            - generic [ref=e235] [cursor=pointer]: 10 ▾
        - generic [ref=e244]:
          - generic [ref=e246]: Growth Chart
          - generic:
            - generic:
              - generic:
                - generic: Infant - Growth Chart (1-24Months) - مؤشر النمو للاطفال (1-24 ) شهر
                - generic:
                  - generic:
                    - paragraph: Head circumference for age
                - generic:
                  - generic:
                    - paragraph: Length for weight chart
                - generic:
                  - generic:
                    - paragraph: BMI for age
                - generic:
                  - generic:
                    - paragraph: Length for age
                - generic: Neonate- Growth chart (0-4weeks)مؤشر النمو - للاطفال (0-4) اسبوع
                - generic:
                  - generic:
                    - paragraph: Head circumference for age
                - generic:
                  - generic:
                    - paragraph: Length for age
                - generic: Young Child - Growth Chart (25-60 Months) ( مؤشر النمو - للاطفال (25 - 60
                - generic:
                  - generic:
                    - paragraph: Length for age
                - generic:
                  - generic:
                    - paragraph: Weight for age
                - generic:
                  - generic:
                    - paragraph: Length for weight chart
                - generic:
                  - generic:
                    - paragraph: Head circumference for age
                - generic:
                  - generic:
                    - paragraph: BMI for age
                - generic: Actions
                - generic:
                  - generic:
                    - paragraph: Record Current Data
                - generic:
                  - generic:
                    - paragraph: Record Historical Data
          - img [ref=e247] [cursor=pointer]
        - generic [ref=e259]:
          - generic [ref=e260]:
            - text: Rad Reports
            - img [ref=e262] [cursor=pointer]
          - generic [ref=e267]:
            - generic [ref=e268]: No Clinical reports
            - generic [ref=e269]: No clinical reports for this patient
        - generic [ref=e276]:
          - generic [ref=e277]:
            - text: Lab Reports
            - img [ref=e279] [cursor=pointer]
          - generic [ref=e284]:
            - generic [ref=e285]: No Clinical reports
            - generic [ref=e286]: No clinical reports for this patient
        - generic [ref=e293]:
          - generic [ref=e294]:
            - text: Observations
            - generic [ref=e296]:
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - paragraph: Vitals
                  - generic:
                    - generic:
                      - paragraph: Student
            - img [ref=e299] [cursor=pointer]
          - generic [ref=e304]:
            - generic [ref=e305]: No observations
            - generic [ref=e306]: No visit record for this patient
            - generic [ref=e308]:
              - button "New" [ref=e311] [cursor=pointer]
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - paragraph: Vitals
                  - generic:
                    - generic:
                      - paragraph: Student
        - generic [ref=e318]:
          - generic [ref=e319]: Upload Document
          - generic [ref=e325]:
            - generic [ref=e326]: No Clinical reports
            - generic [ref=e327]: No clinical reports for this patient
    - generic:
      - generic:
        - generic:
          - generic:
            - paragraph: "2001111111111"
    - generic:
      - generic:
        - generic:
          - generic:
            - paragraph: Available
        - generic:
          - generic:
            - paragraph: Do_not_disturb
        - generic:
          - generic:
            - paragraph: Deceased
```

# Test source

```ts
  1   | import { expect, Locator, Page } from '@playwright/test';
  2   | 
  3   | export class PractitionerPage {
  4   |   private readonly patientsCount: Locator;
  5   |   private readonly facilityMenu: Locator;
  6   |   private readonly facilityOption: Locator;
  7   |   private readonly practitionerSelection: Locator;
  8   |   private readonly patient: Locator;
  9   |   private readonly newDocument: Locator;
  10  |   private readonly startConsultationButton: Locator;
  11  |   private readonly clinicianRole: Locator;
  12  |   private readonly continueRoleButton: Locator;
  13  | 
  14  |   constructor(private readonly page: Page) {
  15  |     this.patientsCount = page.locator(
  16  |       'xpath=/html/body/app-root/app-crm/div/div/app-crm-leads/div[2]/div/div[1]/app-crm-quick-filters/div/div/div[2]/div[2]/div[3]/div'
  17  |     );
  18  |     this.facilityMenu = page.locator('#facility-menu');
  19  |     this.clinicianRole = page.locator('#role_clinic');
  20  |     this.continueRoleButton = page.getByRole('button', {
  21  |       name: 'Continue',
  22  |       exact: true
  23  |     });
  24  |     this.facilityOption = page.locator(
  25  |       '#facility-menu-actions > div > div > div > div > div:nth-child(3)'
  26  |     );
  27  |     this.practitionerSelection = page.locator(
  28  |       'body > app-root > app-crm > div > div > app-clinical-diary > div > div.diary-container > div.quick-filters > app-crm-quick-filters > div > div > div.quick-filter-list.ng-star-inserted > div:nth-child(2) > div.filter-name.has-count.no-icon'
  29  |     );
  30  |     this.patient = page
  31  |       .locator('div.col-patient div.patient-name > p.no-margin')
  32  |       .first();
  33  |     this.newDocument = page.locator('div.new-actions.pointer');
  34  |     this.startConsultationButton = page.locator(
  35  |       'div.start-consult-dialog button.primary-button'
  36  |     );
  37  |   }
  38  | 
  39  |   async continueRole() {
  40  |     await expect(this.continueRoleButton).toBeEnabled({
  41  |       timeout: 10000
  42  |     });
  43  |     await this.continueRoleButton.click();
  44  |     return this;
  45  |   }
  46  | 
  47  |   async selectRole() {
  48  |     await this.clinicianRole.waitFor({
  49  |       state: 'visible',
  50  |       timeout: 15000
  51  |     });
  52  |     await this.clinicianRole.check();
  53  |     await expect(this.clinicianRole).toBeChecked();
  54  |     return this;
  55  |   }
  56  | 
  57  |   async selectClinic() {
  58  |     await this.facilityMenu.waitFor({ state: 'visible', timeout: 15000 });
  59  |     await this.facilityMenu.click();
  60  |     await this.facilityOption.waitFor({ state: 'visible', timeout: 15000 });
  61  |     await this.facilityOption.click();
  62  |     return this;
  63  |   }
  64  | 
  65  |   async selectPractitioner() {
  66  |     await this.practitionerSelection.waitFor({
  67  |       state: 'visible',
  68  |       timeout: 15000
  69  |     });
  70  |     await this.practitionerSelection.scrollIntoViewIfNeeded();
  71  |     await this.practitionerSelection.click();
  72  |     return this;
  73  |   }
  74  | 
  75  |   async selectPatient() {
  76  |     await this.patient.waitFor({ state: 'visible', timeout: 15000 });
  77  |     await this.patient.scrollIntoViewIfNeeded();
  78  |     await this.patient.click();
  79  |     return this;
  80  |   }
  81  | 
  82  |   async startConsultation() {
> 83  |     await this.startConsultationButton.waitFor({
      |                                        ^ TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
  84  |       state: 'visible',
  85  |       timeout: 15000
  86  |     });
  87  |     await this.startConsultationButton.click();
  88  |     return this;
  89  |   }
  90  | 
  91  |   async createOrder() {
  92  |     await this.newDocument.waitFor({ state: 'visible', timeout: 15000 });
  93  |     await this.newDocument.click();
  94  |     return this;
  95  |   }
  96  | 
  97  |   async verifyLeadsCountIsGreaterThanOne() {
  98  |     await this.patientsCount.waitFor({
  99  |       state: 'visible',
  100 |       timeout: 15000
  101 |     });
  102 | 
  103 |     const n = Number((await this.patientsCount.innerText()).trim());
  104 |     expect(n).toBeGreaterThanOrEqual(1);
  105 |   }
  106 | }
  107 | 
```