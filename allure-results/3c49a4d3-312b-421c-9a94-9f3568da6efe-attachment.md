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

Locator: locator('.concept').filter({ hasText: /^Physician order form UHI$/ })
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('.concept').filter({ hasText: /^Physician order form UHI$/ }) with timeout 15000ms
  - waiting for locator('.concept').filter({ hasText: /^Physician order form UHI$/ })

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
- text: Choose Templates
- img
- img
- textbox "Search"
- text: Record Clinical Notes
- img
- text: Pressure Ulcer Assessment
- img
- img
- text: Fall Risk Assessment /تقييم مخاطر السقوط
- img
- img
- text: Patient Vitals/العلامات الحيوية للمريض
- img
- img
- text: Nutritional Risk Assessment
- img
- img
- text: Dental consultation Form
- img
- img
- text: Consultation Free hand
- img
- img
- text: Postpartum Consultation Form
- img
- img
- text: Pain Assessment/تقييم شدة الألم
- img
- img
- text: Pediatric Consultation Form
- img
- img
- text: Referral Feedback Form
- img
- img
- text: COVID 19
- img
- img
- text: Physician’s Order Form/ أوامر الطبيب
- img
- img
- text: OP consultation form
- img
- img
- text: Annual checkup
- img
- img
- text: Growth Chart Form1
- img
- img
- text: Allergy Record
- img
- img
- text: Dental
- img
- img
- text: Obstetrics Assessment Form
- img
- img
- text: Obstetrics Nurse
- img
- img
- text: Obstetric Consultation Form
- img
- img
- text: IP Initial Assessment Pediatric
- img
- img
- text: Students' health check-up
- img
- img
- text: Students dental checkup
- img
- img
- text: Chronic Form
- img
- img
- text: ER Assessment Form
- img
- img
- text: ER physician notes
- img
- img
- text: Main Assessment of psychiatric and addiction patients
- img
- img
- text: Pediatric Rapid Response Team استدعاء فريق الاستجابة السريع
- img
- img
- text: Heart consultation committee لجنة القلب
- img
- img
- text: Annual checkup form
- img
- img
- text: Remarks
- img
- img
- text: شهادة تقدير عجز مرضي لمؤمن عليه مجموعة (أ)
- img
- img
- text: Students Health Checkup Summary and Recommendations Main
- img
- img
- text: Sports Schools Students' Cardiology Checkup Report
- img
- img
- text: Physician order form UHI
- img
- text: Allergy
- img
- text: Allergy Form for Doctor
- img
- text: Vitals
- img
- text: Patient Vitals
- img
- img
- text: Growth Chart Form
- img
- text: Forms
- img
- text: Internal And External Consultation
- img
- img
- text: Assessment of psychiatric and addiction patients
- img
```

# Test source

```ts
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
  129 |     const physicianOrderForm = this.page.locator('.concept')
  130 |         .filter({ hasText: /^Physician order form UHI$/ });
  131 | 
> 132 |     await expect(physicianOrderForm).toBeVisible({ timeout: 15000 });
      |                                      ^ Error: expect(locator).toBeVisible() failed
  133 |     await physicianOrderForm.click();
  134 | 
  135 |     return this;
  136 |   }
  137 | 
  138 | 
  139 | 
  140 |   async verifyLeadsCountIsGreaterThanOne() {
  141 |     await this.patientsCount.waitFor({
  142 |       state: 'visible',
  143 |       timeout: 15000
  144 |     });
  145 | 
  146 |     const n = Number((await this.patientsCount.innerText()).trim());
  147 |     expect(n).toBeGreaterThanOrEqual(1);
  148 |   }
  149 | }
  150 | 
```