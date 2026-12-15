# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: normalcases\EligibiltyCheck\Predetermination.spec.ts >> predetermination orders
- Location: src\tests\normalcases\EligibiltyCheck\Predetermination.spec.ts:5:5

# Error details

```
Error: locator.waitFor: Target page, context or browser has been closed
Call log:
  - waiting for locator('div.start-consult-dialog button.primary-button') to be visible

```

# Test source

```ts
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
  75  |   async selectPatient(patientName: string, patientId: string) {
  76  |     const patientRows = this.page.locator('.patients-list-item');
  77  | 
  78  |     await patientRows.first().waitFor({
  79  |       state: 'visible',
  80  |       timeout: 20000
  81  |     });
  82  | 
  83  |     const matchingRows: Locator[] = [];
  84  |     const rowCount = await patientRows.count();
  85  | 
  86  |     for (let i = 0; i < rowCount; i++) {
  87  |       const row = patientRows.nth(i);
  88  |       const name = (
  89  |         await row.locator('.patient-name p.no-margin').textContent() ?? ''
  90  |       ).trim();
  91  |       const secondaryText = (
  92  |         await row.locator('.patient-name p.secondary-text').textContent() ?? ''
  93  |       ).trim();
  94  |       const rowPatientId = secondaryText.split(/[，,]/)[0].trim();
  95  | 
  96  |       if (name === patientName.trim() && rowPatientId === patientId.trim()) {
  97  |         matchingRows.push(row);
  98  |       }
  99  |     }
  100 | 
  101 |     expect(
  102 |       matchingRows,
  103 |       `Expected exactly one patient matching name "${patientName}" and ID "${patientId}". Found ${matchingRows.length}.`
  104 |     ).toHaveLength(1);
  105 | 
  106 |     await matchingRows[0].scrollIntoViewIfNeeded();
  107 |     await matchingRows[0].click();
  108 | 
  109 |     console.log(
  110 |       `✅ Selected patient in practitioner page: ${patientName} | ${patientId}`
  111 |     );
  112 | 
  113 |     return this;
  114 |   }
  115 | 
  116 |   async startConsultation() {
> 117 |     await this.startConsultationButton.waitFor({
      |                                        ^ Error: locator.waitFor: Target page, context or browser has been closed
  118 |       state: 'visible',
  119 |       timeout: 15000
  120 |     });
  121 |     await this.startConsultationButton.click();
  122 |     return this;
  123 |   }
  124 | 
  125 |   async createOrder() {
  126 |     await this.newDocument.waitFor({ state: 'visible', timeout: 15000 });
  127 |     await this.newDocument.click();
  128 |     return this;
  129 |   }
  130 | 
  131 |   async verifyLeadsCountIsGreaterThanOne() {
  132 |     await this.patientsCount.waitFor({
  133 |       state: 'visible',
  134 |       timeout: 15000
  135 |     });
  136 | 
  137 |     const n = Number((await this.patientsCount.innerText()).trim());
  138 |     expect(n).toBeGreaterThanOrEqual(1);
  139 |   }
  140 | }
  141 | 
```