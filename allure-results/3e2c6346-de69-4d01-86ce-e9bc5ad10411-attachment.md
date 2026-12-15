# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: normalcases\EligibiltyCheck\Predetermination.spec.ts >> predetermination orders
- Location: src\tests\normalcases\EligibiltyCheck\Predetermination.spec.ts:5:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.container.content input[placeholder="Search"]')
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('.container.content input[placeholder="Search"]') with timeout 15000ms
  - waiting for locator('.container.content input[placeholder="Search"]')

```

```yaml
- img
- img
- img
- img
- img
- img
- textbox "Search for patients by name/mobile number/ UHID/ Insurance ID"
- text: Language English
- img
- text: Governance Port Said
- img
- text: Facility El Arab Center - UAT
- img
- text: FD
- img
- text: رح
- paragraph: روفانا حسين محمد حسين محمد على 27Y Female
- paragraph: A100061206
- text: Annual Checkup/حالات فحص شامل
- img
- text: New Documents
- img
- text: Reports
- img
- text: May 20
- paragraph: Physician’s Order Form/ أوامر الطبيب 06:31 pm
- paragraph: El Nasr Doctor, El Arab Center - UAT
- text: May 20
- paragraph: OP consultation form 06:29 pm
- paragraph: El Nasr Doctor, El Arab Center - UAT
- img
- text: "1"
- img
- text: 10 ▾
- img
- text: Clinical Profile
- img
- paragraph: Diagnosis
- text: AB70.0 Otorrhoea
- img
- text: Recent Order
- img
- text: Placed 0 Completed 0 Pending 0
- separator
- text: Recent Orders No orders No orders for this patient
- img
- img
- text: 10 ▾
- img
- text: Medications
- img
- text: Show discontinue drugs
- img
- text: 1 2 3 4 ... NaN
- img
- text: 10 ▾
- img
- text: Visit Summary
- img
- text: IP Visit 0 OP Visit 2 Emergency 0 Previous visits Nov 15 2026
- paragraph: Family Doctor
- paragraph: Family Medicine Splty
- paragraph: No reports available 04:40 pm
- text: May 20 2026
- paragraph: El Nasr Doctor
- paragraph: Family Medicine Splty
- text: 07:27 pm
- img
- text: "1"
- img
- text: 10 ▾
- img
- text: Growth Chart Infant - Growth Chart (1-24Months) - مؤشر النمو للاطفال (1-24 ) شهر
- paragraph:
  - text: Head circumference for age
  - img
- paragraph: Length for weight chart
- paragraph: BMI for age
- paragraph: Length for age
- text: Neonate- Growth chart (0-4weeks)مؤشر النمو - للاطفال (0-4) اسبوع
- paragraph: Head circumference for age
- paragraph: Length for age
- text: Young Child - Growth Chart (25-60 Months) ( مؤشر النمو - للاطفال (25 - 60
- paragraph: Length for age
- paragraph: Weight for age
- paragraph: Length for weight chart
- paragraph: Head circumference for age
- paragraph: BMI for age
- text: Actions
- paragraph: Record Current Data
- paragraph: Record Historical Data
- img
- img
- text: Rad Reports
- img
- text: No Clinical reports No clinical reports for this patient
- img
- text: Lab Reports
- img
- text: No Clinical reports No clinical reports for this patient
- img
- text: Observations
- paragraph: Vitals
- paragraph: Student
- img
- text: No observations No visit record for this patient
- button "New"
- paragraph: Vitals
- paragraph: Student
- img
- text: Upload Document No Clinical reports No clinical reports for this patient
- paragraph: "2001221511662"
- paragraph:
  - img
  - text: Available
- paragraph:
  - img
  - text: Do_not_disturb
- paragraph:
  - img
  - text: Deceased
- text: Physician order form UHI
- img
- text: روفانا حسين محمد حسين محمد على 27Y, Female, A100061206
- img
- img
- text: ICD11 Diagnosis
- textbox "Enter ICD11 Diagnosis" [disabled]
- paragraph
- img
- text: Lab Orders
- textbox "Enter Lab Orders" [disabled]
- paragraph
- img
- text: Radiology Orders
- textbox "Enter Radiology Orders" [disabled]
- paragraph
- img
- text: Prescription Orders
- textbox "Enter Prescription Orders" [disabled]
- paragraph
- img
- text: Request to admission
- textbox "Enter Request to admission" [disabled]
- paragraph
- img
- text: Referral for specialty
- textbox "Enter Referral for specialty" [disabled]
- paragraph
- button "< Previous" [disabled]
- button "Next" [disabled]
- button "Save as draft"
- button "Submit"
- img
- text: ICD11 Diagnosis
- img
- text: Lab Orders
- img
- text: Radiology Orders
- img
- text: Prescription Orders
- img
- text: Request to admission
- img
- text: Referral for specialty
- img
- text: Preview
- img
- text: ICD11 Diagnosis
- textbox "Search"
- button "Next"
- button "Previous" [disabled]
- button "Close"
```

# Test source

```ts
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
  117 |     await this.startConsultationButton.waitFor({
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
  128 | 
  129 |     const contentContainer = this.page.locator('.container.content');
  130 |     const searchInput = contentContainer.locator('input[placeholder="Search"]');
  131 | 
  132 |     await searchInput.waitFor({ state: 'visible', timeout: 15000 });
  133 |     await searchInput.fill('Physician order form UHI');
  134 | 
  135 |     // Locate the exact concept after filtering
  136 |     const physicianOrderForm = contentContainer
  137 |         .locator('div.concept')
  138 |         .filter({
  139 |           has: this.page.locator('img[src="assets/icon/note.svg"]')
  140 |         })
  141 |         .filter({
  142 |           hasText: 'Physician order form UHI'
  143 |         });
  144 |     await expect(physicianOrderForm).toHaveCount(1, { timeout: 15000 });
  145 |     await expect(physicianOrderForm).toBeVisible();
  146 |     await physicianOrderForm.scrollIntoViewIfNeeded();
  147 |     await physicianOrderForm.click();
  148 | 
  149 |     console.log('Clicked Physician order form UHI successfully');
  150 | 
  151 |     return this;
  152 |   }
  153 |   async verifyLeadsCountIsGreaterThanOne() {
  154 |     await this.patientsCount.waitFor({
  155 |       state: 'visible',
  156 |       timeout: 15000
  157 |     });
  158 | 
  159 |     const n = Number((await this.patientsCount.innerText()).trim());
  160 |     expect(n).toBeGreaterThanOrEqual(1);
  161 |   }
  162 | 
  163 |   async chooseDiagnoseMethod() {
  164 |     // Step 1: Search for ICD11 Diagnosis in the form components list
  165 |     const componentSearch = this.page
  166 |         .locator('.container.content input[placeholder="Search"]');
  167 | 
> 168 |     await expect(componentSearch).toBeVisible({ timeout: 15000 });
      |                                   ^ Error: expect(locator).toBeVisible() failed
  169 |     await componentSearch.fill('ICD11 Diagnosis');
  170 | 
  171 |     // Step 2: Select ICD11 Diagnosis component
  172 |     const icd11Diagnosis = this.page
  173 |         .locator('.container.content .concept')
  174 |         .filter({ hasText: 'ICD11 Diagnosis' });
  175 | 
  176 |     await expect(icd11Diagnosis).toBeVisible({ timeout: 15000 });
  177 |     await icd11Diagnosis.click();
  178 | 
  179 |     // Step 3: Search for the actual diagnosis
  180 |     const diagnosisSearch = this.page.locator('#icd11search');
  181 | 
  182 |     await expect(diagnosisSearch).toBeVisible({ timeout: 15000 });
  183 |     await diagnosisSearch.fill('Acute headache');
  184 | 
  185 |     // Step 4: Select Acute headache diagnosis
  186 |     const diagnosisResult = this.page
  187 |         .locator('div.content')
  188 |         .filter({ hasText: 'Acute headache, not elsewhere classified' })
  189 |         .filter({ hasText: 'MG31.1' });
  190 | 
  191 |     await expect(diagnosisResult).toBeVisible({ timeout: 20000 });
  192 |     await diagnosisResult.click();
  193 | 
  194 |     console.log('Selected diagnosis: Acute headache (MG31.1)');
  195 | 
  196 |     return this;
  197 |   }
  198 | }
  199 | 
```