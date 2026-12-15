# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: normalcases\EligibiltyCheck\Predetermination.spec.ts >> FullPredOrder
- Location: src\tests\normalcases\EligibiltyCheck\Predetermination.spec.ts:30:5

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  locator('.container.content').locator('div.concept').filter({ has: locator('img[src="assets/icon/note.svg"]') }).filter({ hasText: 'Physician order form UHI' })
Expected: 1
Received: 0
Timeout:  15000ms

Call log:
  - Expect "toHaveCount" locator('.container.content').locator('div.concept').filter({ has: locator('img[src="assets/icon/note.svg"]') }).filter({ hasText: 'Physician order form UHI' }) with timeout 15000ms
  - waiting for locator('.container.content').locator('div.concept').filter({ has: locator('img[src="assets/icon/note.svg"]') }).filter({ hasText: 'Physician order form UHI' })
    33 × locator resolved to 0 elements
       - unexpected value "0"

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e6]:
    - img [ref=e9] [cursor=pointer]
    - img [ref=e12] [cursor=pointer]
    - img [ref=e15] [cursor=pointer]
    - img [ref=e18] [cursor=pointer]
    - img [ref=e21] [cursor=pointer]
    - generic [ref=e23] [cursor=pointer]
  - generic [ref=e26]:
    - generic [ref=e29]:
      - textbox "Search for patients by name/mobile number/ UHID/ Insurance ID" [ref=e32]
      - generic [ref=e33]:
        - generic [ref=e34]:
          - text: Language
          - generic [ref=e35] [cursor=pointer]: English
        - generic [ref=e37]:
          - text: Governance
          - generic [ref=e38] [cursor=pointer]: Port Said
        - generic [ref=e40]:
          - text: Facility
          - generic [ref=e41] [cursor=pointer]: El Arab Center - UAT
        - generic [ref=e43] [cursor=pointer]: FD
    - generic [ref=e49]:
      - generic [ref=e50]:
        - generic [ref=e53]:
          - generic [ref=e54]: مم
          - generic [ref=e55]:
            - paragraph [ref=e56]: محمد محمود حسنى رمضان عبدربه 18Y Male
            - paragraph [ref=e57]: A100070691
        - generic [ref=e60]:
          - generic [ref=e61]: Annual Checkup/حالات فحص شامل
          - generic [ref=e62] [cursor=pointer]
          - generic [ref=e64] [cursor=pointer]: New Documents
      - generic [ref=e67]:
        - generic [ref=e73]:
          - generic [ref=e74]:
            - text: Reports
            - img [ref=e76] [cursor=pointer]
          - generic [ref=e79]:
            - generic [ref=e80]: Aug 26
            - generic [ref=e82]:
              - paragraph [ref=e83]:
                - text: Physician’s Order Form/ أوامر الطبيب
                - generic [ref=e84]: 11:29 am
              - paragraph [ref=e85]: El Nasr Doctor, El Arab Center - UAT
          - generic [ref=e88]:
            - generic [ref=e89]:
              - generic [ref=e90] [cursor=pointer]
              - generic [ref=e92] [cursor=pointer]: "1"
              - generic [ref=e95] [cursor=pointer]
            - generic [ref=e97] [cursor=pointer]: 10 ▾
        - generic [ref=e105]:
          - generic [ref=e106]:
            - text: Clinical Profile
            - img [ref=e108] [cursor=pointer]
          - generic [ref=e110] [cursor=pointer]:
            - paragraph [ref=e111]: Diagnosis
            - generic [ref=e112]: DA41.00 Gastroparesis
        - generic [ref=e119]:
          - generic [ref=e120]:
            - text: Recent Order
            - img [ref=e122] [cursor=pointer]
          - generic [ref=e123]:
            - generic [ref=e124]:
              - generic [ref=e126]:
                - text: Placed
                - generic [ref=e127]: "0"
              - generic [ref=e130]:
                - text: Completed
                - generic [ref=e131]: "0"
              - generic [ref=e134]:
                - text: Pending
                - generic [ref=e135]: "0"
            - separator [ref=e137]
            - generic [ref=e138]: Recent Orders
            - generic [ref=e142]:
              - generic [ref=e143]: No orders
              - generic [ref=e144]: No orders for this patient
          - generic [ref=e147]:
            - generic [ref=e148]:
              - generic [ref=e149] [cursor=pointer]
              - generic [ref=e151] [cursor=pointer]
            - generic [ref=e153] [cursor=pointer]: 10 ▾
        - generic [ref=e161]:
          - generic [ref=e162]:
            - text: Medications
            - img [ref=e164] [cursor=pointer]
          - generic [ref=e165]:
            - generic [ref=e166]: Show discontinue drugs
            - generic [ref=e168] [cursor=pointer]
          - generic [ref=e174]:
            - generic [ref=e175]:
              - generic [ref=e176] [cursor=pointer]
              - generic [ref=e178] [cursor=pointer]:
                - generic [ref=e179]: "1"
                - generic [ref=e181]: "2"
                - generic [ref=e183]: "3"
                - generic [ref=e185]: "4"
                - text: ...
              - generic [ref=e187] [cursor=pointer]: NaN
              - generic [ref=e190] [cursor=pointer]
            - generic [ref=e192] [cursor=pointer]: 10 ▾
        - generic [ref=e200]:
          - generic [ref=e201]:
            - text: Visit Summary
            - img [ref=e203] [cursor=pointer]
          - generic [ref=e206]:
            - generic [ref=e207]:
              - generic [ref=e209]:
                - text: IP Visit
                - generic [ref=e210]: "0"
              - generic [ref=e213]:
                - text: OP Visit
                - generic [ref=e214]: "2"
              - generic [ref=e217]:
                - text: Emergency
                - generic [ref=e218]: "0"
            - generic [ref=e220]:
              - generic [ref=e221]: Previous visits
              - generic [ref=e222] [cursor=pointer]:
                - generic [ref=e223]: Nov 23 2026
                - generic [ref=e225]:
                  - generic [ref=e226]:
                    - paragraph [ref=e227]: Family Doctor
                    - paragraph [ref=e228]: Family Medicine Splty
                  - paragraph [ref=e229]:
                    - text: No reports available
                    - generic [ref=e230]: 01:38 pm
              - generic [ref=e231] [cursor=pointer]:
                - generic [ref=e232]: Aug 26 2026
                - generic [ref=e234]:
                  - generic [ref=e235]:
                    - paragraph [ref=e236]: El Nasr Doctor
                    - paragraph [ref=e237]: Family Medicine Splty
                  - generic [ref=e238]: 11:28 am
          - generic [ref=e242]:
            - generic [ref=e243]:
              - generic [ref=e244] [cursor=pointer]
              - generic [ref=e246] [cursor=pointer]: "1"
              - generic [ref=e249] [cursor=pointer]
            - generic [ref=e251] [cursor=pointer]: 10 ▾
        - generic [ref=e260]:
          - generic [ref=e262]: Growth Chart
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
          - img [ref=e263] [cursor=pointer]
        - generic [ref=e275]:
          - generic [ref=e276]:
            - text: Rad Reports
            - img [ref=e278] [cursor=pointer]
          - generic [ref=e283]:
            - generic [ref=e284]: No Clinical reports
            - generic [ref=e285]: No clinical reports for this patient
        - generic [ref=e292]:
          - generic [ref=e293]:
            - text: Lab Reports
            - img [ref=e295] [cursor=pointer]
          - generic [ref=e300]:
            - generic [ref=e301]: No Clinical reports
            - generic [ref=e302]: No clinical reports for this patient
        - generic [ref=e309]:
          - generic [ref=e310]:
            - text: Observations
            - generic [ref=e312]:
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - paragraph: Vitals
                  - generic:
                    - generic:
                      - paragraph: Student
            - img [ref=e315] [cursor=pointer]
          - generic [ref=e320]:
            - generic [ref=e321]: No observations
            - generic [ref=e322]: No visit record for this patient
            - generic [ref=e324]:
              - button "New" [ref=e327] [cursor=pointer]
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - paragraph: Vitals
                  - generic:
                    - generic:
                      - paragraph: Student
        - generic [ref=e334]:
          - generic [ref=e335]: Upload Document
          - generic [ref=e341]:
            - generic [ref=e342]: No Clinical reports
            - generic [ref=e343]: No clinical reports for this patient
          - generic [ref=e346]:
            - generic [ref=e347]:
              - generic [ref=e348] [cursor=pointer]
              - generic [ref=e350] [cursor=pointer]
            - generic [ref=e352] [cursor=pointer]: 10 ▾
    - generic:
      - generic:
        - generic:
          - generic:
            - paragraph: "2001224636535"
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
    - generic [ref=e358]:
      - generic [ref=e361]:
        - generic [ref=e362]: Choose Templates
        - generic [ref=e363] [cursor=pointer]
      - textbox "Search" [active] [ref=e368]: Physician order form UHI
```

# Test source

```ts
  44  |     return this;
  45  |   }
  46  | 
  47  |   async selectRole() {
  48  |     await this.clinicianRoleRadioLocator.waitFor({
  49  |       state: 'visible',
  50  |       timeout: 15000
  51  |     });
  52  |     await this.clinicianRoleRadioLocator.check();
  53  |     await expect(this.clinicianRoleRadioLocator).toBeChecked();
  54  |     return this;
  55  |   }
  56  | 
  57  |   async selectClinic() {
  58  |     await this.clinicFacilityMenuLocator.waitFor({ state: 'visible', timeout: 15000 });
  59  |     await this.clinicFacilityMenuLocator.click();
  60  |     await this.clinicFacilityOptionLocator.waitFor({ state: 'visible', timeout: 15000 });
  61  |     await this.clinicFacilityOptionLocator.click();
  62  |     return this;
  63  |   }
  64  | 
  65  |   async selectPractitioner() {
  66  |     await this.practitionerFilterLocator.waitFor({
  67  |       state: 'visible',
  68  |       timeout: 15000
  69  |     });
  70  |     await this.practitionerFilterLocator.scrollIntoViewIfNeeded();
  71  |     await this.practitionerFilterLocator.click();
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
  117 |     await this.startConsultationButtonLocator.waitFor({
  118 |       state: 'visible',
  119 |       timeout: 15000
  120 |     });
  121 |     await this.startConsultationButtonLocator.click();
  122 |     return this;
  123 |   }
  124 | 
  125 |   async selectPhysicianOrderFormUHI() {
  126 |     await this.newDocumentButtonLocator.waitFor({ state: 'visible', timeout: 15000 });
  127 |     await this.newDocumentButtonLocator.click();
  128 | 
  129 |     const physicianOrderFormContentContainer = this.page.locator('.container.content');
  130 |     const physicianOrderFormSearchInput = physicianOrderFormContentContainer.locator('input[placeholder="Search"]');
  131 | 
  132 |     await physicianOrderFormSearchInput.waitFor({ state: 'visible', timeout: 15000 });
  133 |     await physicianOrderFormSearchInput.fill('Physician order form UHI');
  134 | 
  135 |     // Locate the exact concept after filtering
  136 |     const physicianOrderFormResult = physicianOrderFormContentContainer
  137 |         .locator('div.concept')
  138 |         .filter({
  139 |           has: this.page.locator('img[src="assets/icon/note.svg"]')
  140 |         })
  141 |         .filter({
  142 |           hasText: 'Physician order form UHI'
  143 |         });
> 144 |     await expect(physicianOrderFormResult).toHaveCount(1, { timeout: 15000 });
      |                                            ^ Error: expect(locator).toHaveCount(expected) failed
  145 |     await expect(physicianOrderFormResult).toBeVisible();
  146 |     await physicianOrderFormResult.scrollIntoViewIfNeeded();
  147 |     await physicianOrderFormResult.click();
  148 | 
  149 |     console.log('Clicked Physician order form UHI successfully');
  150 | 
  151 |     return this;
  152 |   }
  153 |   async verifyLeadsCountIsGreaterThanOne() {
  154 |     await this.patientsCountLocator.waitFor({
  155 |       state: 'visible',
  156 |       timeout: 15000
  157 |     });
  158 | 
  159 |     const n = Number((await this.patientsCountLocator.innerText()).trim());
  160 |     expect(n).toBeGreaterThanOrEqual(1);
  161 |   }
  162 | 
  163 |   async selectAcuteHeadacheDiagnosis() {
  164 |     const icd11DiagnosisCategoryLocator = this.page.locator(
  165 |         'div.directive-linked-title'
  166 |     ).filter({
  167 |       hasText: 'ICD11 Diagnosis'
  168 |     });
  169 |     await expect(icd11DiagnosisCategoryLocator).toBeVisible({ timeout: 30000 });
  170 |     await icd11DiagnosisCategoryLocator.click();
  171 |     const acuteHeadacheDiagnosisSearchInput = this.page.locator('#icd11search');
  172 |     await expect(acuteHeadacheDiagnosisSearchInput).toBeVisible({ timeout: 30000 });
  173 |     await acuteHeadacheDiagnosisSearchInput.fill('Acute headache');
  174 |     await acuteHeadacheDiagnosisSearchInput.press('Enter');
  175 |     const acuteHeadacheDiagnosisResult = this.page.locator('div.content')
  176 |         .filter({
  177 |           hasText: 'Acute headache, not elsewhere classified'
  178 |         })
  179 |         .filter({
  180 |           hasText: 'MG31.1'
  181 |         });
  182 |     await expect(acuteHeadacheDiagnosisResult).toBeVisible({ timeout: 30000 });
  183 |     await acuteHeadacheDiagnosisResult.click();
  184 |     console.log('Successfully selected: Acute headache (MG31.1)');
  185 |     return this;
  186 |   }
  187 |   async completeAcuteHeadacheDiagnosisDetails() {
  188 | 
  189 |     // 1. Select Primary
  190 |     const primaryDiagnosisOption = this.page
  191 |         .locator('.ui.checkbox')
  192 |         .filter({ hasText: /^Primary$/ });
  193 | 
  194 |     await expect(primaryDiagnosisOption).toBeVisible({ timeout: 15000 });
  195 |     await primaryDiagnosisOption.locator('input[type="radio"]').check();
  196 | 
  197 |     // 2. Select Actual
  198 |     const actualDiagnosisOption = this.page
  199 |         .locator('.ui.checkbox')
  200 |         .filter({ hasText: /^Actual$/ });
  201 | 
  202 |     await expect(actualDiagnosisOption).toBeVisible();
  203 |     await actualDiagnosisOption.locator('input[type="radio"]').check();
  204 | 
  205 |     // 3. Select Certain
  206 |     const certainDiagnosisOption = this.page
  207 |         .locator('.ui.checkbox')
  208 |         .filter({ hasText: /^Certain$/ });
  209 | 
  210 |     await expect(certainDiagnosisOption).toBeVisible();
  211 |     await certainDiagnosisOption.locator('input[type="radio"]').check();
  212 | 
  213 |     // 4. Enter duration value
  214 |     const acuteHeadacheDurationInput = this.page.locator(
  215 |         'input.input-field[type="number"][min="1"][max="100"]'
  216 |     );
  217 | 
  218 |     await expect(acuteHeadacheDurationInput).toBeVisible();
  219 |     await acuteHeadacheDurationInput.fill('4');
  220 | 
  221 |     // 5. Select Weeks
  222 |     const acuteHeadacheDurationUnitSelect = this.page.locator('select.select-time');
  223 | 
  224 |     await expect(acuteHeadacheDurationUnitSelect).toBeVisible();
  225 |     await acuteHeadacheDurationUnitSelect.selectOption('Weeks');
  226 | 
  227 |     console.log('Diagnosis details completed successfully');
  228 | 
  229 |     return this;
  230 |   }
  231 | 
  232 |   async recordAcuteHeadacheDiagnosis() {
  233 |     const diagnosisAcceptButton = this.page.locator(
  234 |         'img[src="assets/new/accept.svg"]'
  235 |     );
  236 | 
  237 |     await expect(diagnosisAcceptButton).toBeVisible({ timeout: 15000 });
  238 |     await diagnosisAcceptButton.click();
  239 | 
  240 |     console.log('Diagnosis recorded successfully');
  241 | 
  242 |     return this;
  243 |   }
  244 | 
```