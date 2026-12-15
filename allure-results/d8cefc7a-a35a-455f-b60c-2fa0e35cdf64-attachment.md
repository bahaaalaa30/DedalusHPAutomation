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

Locator: locator('div.content').filter({ hasText: 'Acute headache, not elsewhere classified' }).filter({ hasText: 'MG31.1' })
Expected: visible
Error: strict mode violation: locator('div.content').filter({ hasText: 'Acute headache, not elsewhere classified' }).filter({ hasText: 'MG31.1' }) resolved to 4 elements:
    1) <div _ngcontent-c29="" class="content container-fluid">…</div> aka getByText('يم ياسر محمد شكرى المنياوى 51Y MaleA100038154New Documents Reports Nov')
    2) <div _ngcontent-c50="" class="content ng-trigger ng-trigger-staggerListAnimation">…</div> aka locator('div').filter({ hasText: /^DiagnosisMG31\.1 Acute headache, not elsewhere classified$/ }).first()
    3) <div _ngcontent-c64="" class="content fluid">…</div> aka locator('.content.fluid')
    4) <div id="F_Container" _ngcontent-c64="" class="content ng-star-inserted">…</div> aka locator('#F_Container')

Call log:
  - Expect "toBeVisible" locator('div.content').filter({ hasText: 'Acute headache, not elsewhere classified' }).filter({ hasText: 'MG31.1' }) with timeout 30000ms
  - waiting for locator('div.content').filter({ hasText: 'Acute headache, not elsewhere classified' }).filter({ hasText: 'MG31.1' })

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
          - generic [ref=e51]: يم
          - generic [ref=e52]:
            - paragraph [ref=e53]: ياسر محمد شكرى المنياوى 51Y Male
            - paragraph [ref=e54]: A100038154
        - generic [ref=e57]:
          - generic [ref=e58] [cursor=pointer]
          - generic [ref=e60] [cursor=pointer]: New Documents
      - generic [ref=e63]:
        - generic [ref=e69]:
          - generic [ref=e70]:
            - text: Reports
            - img [ref=e72] [cursor=pointer]
          - generic [ref=e75]:
            - generic [ref=e76]: Nov 23
            - generic [ref=e78]:
              - paragraph [ref=e79]:
                - text: Physician order form UHI
                - generic [ref=e80]: 12:29 pm
              - paragraph [ref=e81]: Family Doctor, El Arab Center - UAT
          - generic [ref=e84]:
            - generic [ref=e85]:
              - generic [ref=e86] [cursor=pointer]
              - generic [ref=e88] [cursor=pointer]: "1"
              - generic [ref=e91] [cursor=pointer]
            - generic [ref=e93] [cursor=pointer]: 10 ▾
        - generic [ref=e101]:
          - generic [ref=e102]:
            - text: Clinical Profile
            - img [ref=e104] [cursor=pointer]
          - generic [ref=e106] [cursor=pointer]:
            - paragraph [ref=e107]: Diagnosis
            - generic [ref=e108]: MG31.1 Acute headache, not elsewhere classified
        - generic [ref=e115]:
          - generic [ref=e116]:
            - text: Recent Order
            - img [ref=e118] [cursor=pointer]
          - generic [ref=e119]:
            - generic [ref=e120]:
              - generic [ref=e122]:
                - text: Placed
                - generic [ref=e123]: "3"
              - generic [ref=e126]:
                - text: Completed
                - generic [ref=e127]: "2"
              - generic [ref=e130]:
                - text: Pending
                - generic [ref=e131]: "1"
            - separator [ref=e133]
            - generic [ref=e134]:
              - generic [ref=e135]: Recent Orders
              - generic [ref=e136]:
                - generic [ref=e137]: Nov 23
                - generic [ref=e139]:
                  - paragraph [ref=e140]:
                    - generic [ref=e141]: CBC
                    - generic [ref=e142]: 11:29 am
                  - paragraph [ref=e143]:
                    - text: Family Doctor
                    - generic [ref=e144]: Resulted - Complete
              - generic [ref=e145]:
                - generic [ref=e146]: Nov 23
                - generic [ref=e148]:
                  - paragraph [ref=e149]:
                    - generic [ref=e150]: CLOPAM 2mg Box 30 Tablets
                    - generic [ref=e151]: 11:29 am
                  - paragraph [ref=e152]:
                    - text: Family Doctor
                    - generic [ref=e153]: Ordered
              - generic [ref=e154]:
                - generic [ref=e155]: Nov 23
                - generic [ref=e157]:
                  - paragraph [ref=e158]:
                    - generic [ref=e159]: CT of larynx
                    - generic [ref=e160]: 11:29 am
                  - paragraph [ref=e161]:
                    - text: Family Doctor
                    - generic [ref=e162]: Resulted - Complete
          - generic [ref=e165]:
            - generic [ref=e166]:
              - generic [ref=e167] [cursor=pointer]
              - generic [ref=e169] [cursor=pointer]: "1"
              - generic [ref=e172] [cursor=pointer]
            - generic [ref=e174] [cursor=pointer]: 10 ▾
        - generic [ref=e182]:
          - generic [ref=e183]:
            - text: Medications
            - img [ref=e185] [cursor=pointer]
          - generic [ref=e186]:
            - generic [ref=e187]: Show discontinue drugs
            - generic [ref=e189] [cursor=pointer]
          - generic [ref=e195]:
            - generic [ref=e196]:
              - generic [ref=e197] [cursor=pointer]
              - generic [ref=e199] [cursor=pointer]:
                - generic [ref=e200]: "1"
                - generic [ref=e202]: "2"
                - generic [ref=e204]: "3"
                - generic [ref=e206]: "4"
                - text: ...
              - generic [ref=e208] [cursor=pointer]: NaN
              - generic [ref=e211] [cursor=pointer]
            - generic [ref=e213] [cursor=pointer]: 10 ▾
        - generic [ref=e221]:
          - generic [ref=e222]:
            - text: Visit Summary
            - img [ref=e224] [cursor=pointer]
          - generic [ref=e227]:
            - generic [ref=e228]:
              - generic [ref=e230]:
                - text: IP Visit
                - generic [ref=e231]: "0"
              - generic [ref=e234]:
                - text: OP Visit
                - generic [ref=e235]: "1"
              - generic [ref=e238]:
                - text: Emergency
                - generic [ref=e239]: "0"
            - generic [ref=e241]:
              - generic [ref=e242]: Previous visits
              - generic [ref=e243] [cursor=pointer]:
                - generic [ref=e244]: Nov 23 2026
                - generic [ref=e246]:
                  - generic [ref=e247]:
                    - paragraph [ref=e248]: Family Doctor
                    - paragraph [ref=e249]: Family Medicine Splty
                  - generic [ref=e250]: 12:28 pm
          - generic [ref=e254]:
            - generic [ref=e255]:
              - generic [ref=e256] [cursor=pointer]
              - generic [ref=e258] [cursor=pointer]: "1"
              - generic [ref=e261] [cursor=pointer]
            - generic [ref=e263] [cursor=pointer]: 10 ▾
        - generic [ref=e272]:
          - generic [ref=e274]: Growth Chart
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
          - img [ref=e275] [cursor=pointer]
        - generic [ref=e287]:
          - generic [ref=e288]:
            - text: Rad Reports
            - img [ref=e290] [cursor=pointer]
          - generic [ref=e295]:
            - generic [ref=e296]: No Clinical reports
            - generic [ref=e297]: No clinical reports for this patient
        - generic [ref=e304]:
          - generic [ref=e305]:
            - text: Lab Reports
            - img [ref=e307] [cursor=pointer]
          - generic [ref=e312]:
            - generic [ref=e313]: No Clinical reports
            - generic [ref=e314]: No clinical reports for this patient
        - generic [ref=e321]:
          - generic [ref=e322]:
            - text: Observations
            - generic [ref=e324]:
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - paragraph: Vitals
                  - generic:
                    - generic:
                      - paragraph: Student
            - img [ref=e327] [cursor=pointer]
          - generic [ref=e332]:
            - generic [ref=e333]: No observations
            - generic [ref=e334]: No visit record for this patient
            - generic [ref=e336]:
              - button "New" [ref=e339] [cursor=pointer]
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - paragraph: Vitals
                  - generic:
                    - generic:
                      - paragraph: Student
        - generic [ref=e346]:
          - generic [ref=e347]: Upload Document
          - generic [ref=e353]:
            - generic [ref=e354]: No Clinical reports
            - generic [ref=e355]: No clinical reports for this patient
    - generic:
      - generic:
        - generic:
          - generic:
            - paragraph: "2001278627933"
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
    - generic [ref=e361]:
      - generic [ref=e363]:
        - generic [ref=e364]: Physician order form UHI
        - generic [ref=e366] [cursor=pointer]
      - generic [ref=e368]:
        - generic [ref=e369]:
          - generic [ref=e370]:
            - generic [ref=e371] [cursor=pointer]: ياسر محمد شكرى المنياوى
            - generic [ref=e372]: 51Y, Male, A100038154
          - generic [ref=e374] [cursor=pointer]
        - generic [ref=e376]:
          - generic [ref=e379]:
            - generic [ref=e385]:
              - generic [ref=e391]:
                - generic [ref=e392]: ICD11 Diagnosis
                - generic [ref=e394]: MG31.1 Acute headache, not elsewhere classifiedP(Primary, Actual, Certain, 4 Weeks)
              - generic [ref=e401]:
                - generic [ref=e402]: Lab Orders
                - generic [ref=e404]:
                  - textbox "Enter Lab Orders" [disabled] [ref=e405]
                  - paragraph
              - generic [ref=e411]:
                - generic [ref=e412]: Radiology Orders
                - generic [ref=e414]:
                  - textbox "Enter Radiology Orders" [disabled] [ref=e415]
                  - paragraph
              - generic [ref=e421]:
                - generic [ref=e422]: Prescription Orders
                - generic [ref=e424]:
                  - textbox "Enter Prescription Orders" [disabled] [ref=e425]
                  - paragraph
              - generic [ref=e431]:
                - generic [ref=e432]: Request to admission
                - generic [ref=e434]:
                  - textbox "Enter Request to admission" [disabled] [ref=e435]
                  - paragraph
              - generic [ref=e441]:
                - generic [ref=e442]: Referral for specialty
                - generic [ref=e444]:
                  - textbox "Enter Referral for specialty" [disabled] [ref=e445]
                  - paragraph
            - generic [ref=e447]:
              - button "< Previous" [disabled] [ref=e448]
              - button "Next" [disabled] [ref=e449]
              - button "Save as draft" [ref=e450] [cursor=pointer]
              - button "Submit" [ref=e451] [cursor=pointer]
          - generic [ref=e453]:
            - generic [ref=e454]:
              - generic [ref=e455] [cursor=pointer]:
                - generic [ref=e456]: ICD11 Diagnosis
                - generic [ref=e459]: Lab Orders
                - generic [ref=e462]: Radiology Orders
                - generic [ref=e465]: Prescription Orders
                - generic [ref=e468]: Request to admission
                - generic [ref=e471]: Referral for specialty
                - generic [ref=e474]: Preview
              - generic [ref=e480]:
                - generic [ref=e481]:
                  - generic [ref=e482]: ICD11 Diagnosis
                  - generic [ref=e484]:
                    - generic [ref=e485]:
                      - textbox "Search" [active] [ref=e486]: Acute headache
                      - paragraph [ref=e487] [cursor=pointer]: Word list
                    - generic [ref=e488]:
                      - generic [ref=e489] [cursor=pointer]: Acute headache, not elsewhere classified MG31.1
                      - generic [ref=e493] [cursor=pointer]: Other specified secondary headache 8A84.Y
                      - generic [ref=e497] [cursor=pointer]: Acute headache associated with traumatic injury to the head 8A84.0
                  - generic [ref=e501] [cursor=pointer]
                - generic [ref=e502]: MG31.1 Acute headache, not elsewhere classified Primary, Actual, Certain, 4 WeeksPrimary
            - generic [ref=e507]:
              - button "Next" [ref=e508] [cursor=pointer]
              - button "Previous" [disabled] [ref=e509]
              - button "Close" [ref=e510] [cursor=pointer]
```

# Test source

```ts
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
  144 |     await expect(physicianOrderFormResult).toHaveCount(1, { timeout: 15000 });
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
> 182 |     await expect(acuteHeadacheDiagnosisResult).toBeVisible({ timeout: 30000 });
      |                                                ^ Error: expect(locator).toBeVisible() failed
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
  245 |   async selectCBCLabOrder() {
  246 |     // Open the Lab Orders section without leaving the consultation screen.
  247 |     const labOrdersTabLocator = this.page
  248 |       .locator('div.consultation-note-icon')
  249 |       .filter({ has: this.page.locator('span.long-name', { hasText: /^Lab Orders$/ }) });
  250 | 
  251 |     await expect(labOrdersTabLocator).toBeVisible({ timeout: 15000 });
  252 |     await labOrdersTabLocator.click();
  253 | 
  254 |     // Search for CBC using the same flow as diagnosis search.
  255 |     const cbcLabOrderSearchInput = this.page.locator('input[placeholder="Search"]:visible').last();
  256 |     await expect(cbcLabOrderSearchInput).toBeVisible({ timeout: 15000 });
  257 |     await cbcLabOrderSearchInput.fill('CBC');
  258 |     await cbcLabOrderSearchInput.press('Enter');
  259 | 
  260 |     // getByText exact matching normalizes leading/trailing whitespace.
  261 |     const cbcLabOrderResult = this.page.getByText('CBC', { exact: true }).last();
  262 |     await expect(cbcLabOrderResult).toBeVisible({ timeout: 30000 });
  263 |     await cbcLabOrderResult.click();
  264 | 
  265 |     console.log('CBC lab order selected successfully');
  266 | 
  267 |     // Confirm the selected lab order using its accept icon.
  268 |     const cbcLabOrderAcceptButton = this.page
  269 |       .locator('div.save-icn')
  270 |       .locator('img[src="assets/new/accept.svg"]');
  271 | 
  272 |     await expect(cbcLabOrderAcceptButton).toBeVisible({ timeout: 15000 });
  273 |     await cbcLabOrderAcceptButton.click();
  274 | 
  275 |     console.log('CBC lab order completed successfully');
  276 | 
  277 |     return this;
  278 |   }
  279 |   async selectCTOfLarynxRadiologyOrder() {
  280 |     // Open Radiology Orders in the current consultation screen.
  281 |     const radiologyOrdersTabLocator = this.page
  282 |       .locator('div.consultation-note-icon')
```