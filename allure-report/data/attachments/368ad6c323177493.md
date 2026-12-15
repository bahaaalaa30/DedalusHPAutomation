# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: normalcases\EligibiltyCheck\Predetermination.spec.ts >> predetermination orders
- Location: src\tests\normalcases\EligibiltyCheck\Predetermination.spec.ts:5:5

# Error details

```
TimeoutError: locator.scrollIntoViewIfNeeded: Timeout 60000ms exceeded.
Call log:
  - waiting for locator('.concept').filter({ hasText: /^Physician order form UHI$/ })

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
          - generic [ref=e51]: رح
          - generic [ref=e52]:
            - paragraph [ref=e53]: روفانا حسين محمد حسين محمد على 27Y Female
            - paragraph [ref=e54]: A100061206
        - generic [ref=e57]:
          - generic [ref=e58]: Annual Checkup/حالات فحص شامل
          - generic [ref=e59] [cursor=pointer]
          - generic [ref=e61] [cursor=pointer]: New Documents
      - generic [ref=e64]:
        - generic [ref=e70]:
          - generic [ref=e71]:
            - text: Reports
            - img [ref=e73] [cursor=pointer]
          - generic [ref=e75]:
            - generic [ref=e76]:
              - generic [ref=e77]: May 20
              - generic [ref=e79]:
                - paragraph [ref=e80]:
                  - text: Physician’s Order Form/ أوامر الطبيب
                  - generic [ref=e81]: 06:31 pm
                - paragraph [ref=e82]: El Nasr Doctor, El Arab Center - UAT
            - generic [ref=e83]:
              - generic [ref=e84]: May 20
              - generic [ref=e86]:
                - paragraph [ref=e87]:
                  - text: OP consultation form
                  - generic [ref=e88]: 06:29 pm
                - paragraph [ref=e89]: El Nasr Doctor, El Arab Center - UAT
          - generic [ref=e92]:
            - generic [ref=e93]:
              - generic [ref=e94] [cursor=pointer]
              - generic [ref=e96] [cursor=pointer]: "1"
              - generic [ref=e99] [cursor=pointer]
            - generic [ref=e101] [cursor=pointer]: 10 ▾
        - generic [ref=e109]:
          - generic [ref=e110]:
            - text: Clinical Profile
            - img [ref=e112] [cursor=pointer]
          - generic [ref=e114] [cursor=pointer]:
            - paragraph [ref=e115]: Diagnosis
            - generic [ref=e116]: AB70.0 Otorrhoea
        - generic [ref=e123]:
          - generic [ref=e124]:
            - text: Recent Order
            - img [ref=e126] [cursor=pointer]
          - generic [ref=e127]:
            - generic [ref=e128]:
              - generic [ref=e130]:
                - text: Placed
                - generic [ref=e131]: "0"
              - generic [ref=e134]:
                - text: Completed
                - generic [ref=e135]: "0"
              - generic [ref=e138]:
                - text: Pending
                - generic [ref=e139]: "0"
            - separator [ref=e141]
            - generic [ref=e142]: Recent Orders
            - generic [ref=e146]:
              - generic [ref=e147]: No orders
              - generic [ref=e148]: No orders for this patient
          - generic [ref=e151]:
            - generic [ref=e152]:
              - generic [ref=e153] [cursor=pointer]
              - generic [ref=e155] [cursor=pointer]
            - generic [ref=e157] [cursor=pointer]: 10 ▾
        - generic [ref=e165]:
          - generic [ref=e166]:
            - text: Medications
            - img [ref=e168] [cursor=pointer]
          - generic [ref=e169]:
            - generic [ref=e170]: Show discontinue drugs
            - generic [ref=e172] [cursor=pointer]
          - generic [ref=e178]:
            - generic [ref=e179]:
              - generic [ref=e180] [cursor=pointer]
              - generic [ref=e182] [cursor=pointer]:
                - generic [ref=e183]: "1"
                - generic [ref=e185]: "2"
                - generic [ref=e187]: "3"
                - generic [ref=e189]: "4"
                - text: ...
              - generic [ref=e191] [cursor=pointer]: NaN
              - generic [ref=e194] [cursor=pointer]
            - generic [ref=e196] [cursor=pointer]: 10 ▾
        - generic [ref=e204]:
          - generic [ref=e205]:
            - text: Visit Summary
            - img [ref=e207] [cursor=pointer]
          - generic [ref=e210]:
            - generic [ref=e211]:
              - generic [ref=e213]:
                - text: IP Visit
                - generic [ref=e214]: "0"
              - generic [ref=e217]:
                - text: OP Visit
                - generic [ref=e218]: "2"
              - generic [ref=e221]:
                - text: Emergency
                - generic [ref=e222]: "0"
            - generic [ref=e224]:
              - generic [ref=e225]: Previous visits
              - generic [ref=e226] [cursor=pointer]:
                - generic [ref=e227]: Nov 15 2026
                - generic [ref=e229]:
                  - generic [ref=e230]:
                    - paragraph [ref=e231]: Family Doctor
                    - paragraph [ref=e232]: Family Medicine Splty
                  - paragraph [ref=e233]:
                    - text: No reports available
                    - generic [ref=e234]: 04:40 pm
              - generic [ref=e235] [cursor=pointer]:
                - generic [ref=e236]: May 20 2026
                - generic [ref=e238]:
                  - generic [ref=e239]:
                    - paragraph [ref=e240]: El Nasr Doctor
                    - paragraph [ref=e241]: Family Medicine Splty
                  - generic [ref=e242]: 07:27 pm
          - generic [ref=e246]:
            - generic [ref=e247]:
              - generic [ref=e248] [cursor=pointer]
              - generic [ref=e250] [cursor=pointer]: "1"
              - generic [ref=e253] [cursor=pointer]
            - generic [ref=e255] [cursor=pointer]: 10 ▾
        - generic [ref=e264]:
          - generic [ref=e266]: Growth Chart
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
          - img [ref=e267] [cursor=pointer]
        - generic [ref=e279]:
          - generic [ref=e280]:
            - text: Rad Reports
            - img [ref=e282] [cursor=pointer]
          - generic [ref=e287]:
            - generic [ref=e288]: No Clinical reports
            - generic [ref=e289]: No clinical reports for this patient
        - generic [ref=e296]:
          - generic [ref=e297]:
            - text: Lab Reports
            - img [ref=e299] [cursor=pointer]
          - generic [ref=e304]:
            - generic [ref=e305]: No Clinical reports
            - generic [ref=e306]: No clinical reports for this patient
        - generic [ref=e313]:
          - generic [ref=e314]:
            - text: Observations
            - generic [ref=e316]:
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - paragraph: Vitals
                  - generic:
                    - generic:
                      - paragraph: Student
            - img [ref=e319] [cursor=pointer]
          - generic [ref=e324]:
            - generic [ref=e325]: No observations
            - generic [ref=e326]: No visit record for this patient
            - generic [ref=e328]:
              - button "New" [ref=e331] [cursor=pointer]
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - paragraph: Vitals
                  - generic:
                    - generic:
                      - paragraph: Student
        - generic [ref=e338]:
          - generic [ref=e339]: Upload Document
          - generic [ref=e345]:
            - generic [ref=e346]: No Clinical reports
            - generic [ref=e347]: No clinical reports for this patient
    - generic:
      - generic:
        - generic:
          - generic:
            - paragraph: "2001221511662"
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
    - generic [ref=e353]:
      - generic [ref=e355]:
        - generic [ref=e356]: Physician order form UHI
        - generic [ref=e358] [cursor=pointer]
      - generic [ref=e360]:
        - generic [ref=e361]:
          - generic [ref=e362]:
            - generic [ref=e363] [cursor=pointer]: روفانا حسين محمد حسين محمد على
            - generic [ref=e364]: 27Y, Female, A100061206
          - generic [ref=e366] [cursor=pointer]
        - generic [ref=e371]:
          - generic [ref=e377]:
            - generic [ref=e383]:
              - generic [ref=e384]: ICD11 Diagnosis
              - generic [ref=e386]:
                - textbox "Enter ICD11 Diagnosis" [disabled] [ref=e387]
                - paragraph
            - generic [ref=e393]:
              - generic [ref=e394]: Lab Orders
              - generic [ref=e396]:
                - textbox "Enter Lab Orders" [disabled] [ref=e397]
                - paragraph
            - generic [ref=e403]:
              - generic [ref=e404]: Radiology Orders
              - generic [ref=e406]:
                - textbox "Enter Radiology Orders" [disabled] [ref=e407]
                - paragraph
            - generic [ref=e413]:
              - generic [ref=e414]: Prescription Orders
              - generic [ref=e416]:
                - textbox "Enter Prescription Orders" [disabled] [ref=e417]
                - paragraph
            - generic [ref=e423]:
              - generic [ref=e424]: Request to admission
              - generic [ref=e426]:
                - textbox "Enter Request to admission" [disabled] [ref=e427]
                - paragraph
            - generic [ref=e433]:
              - generic [ref=e434]: Referral for specialty
              - generic [ref=e436]:
                - textbox "Enter Referral for specialty" [disabled] [ref=e437]
                - paragraph
          - generic [ref=e439]:
            - button "< Previous" [disabled] [ref=e440]
            - button "Next" [disabled] [ref=e441]
            - button "Save as draft" [ref=e442] [cursor=pointer]
            - button "Submit" [ref=e443] [cursor=pointer]
```

# Test source

```ts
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
  132 |     //await physicianOrderForm.waitFor({ state: 'attached', timeout: 15000 });
> 133 |     await physicianOrderForm.scrollIntoViewIfNeeded();
      |                              ^ TimeoutError: locator.scrollIntoViewIfNeeded: Timeout 60000ms exceeded.
  134 |     await expect(physicianOrderForm).toBeVisible({ timeout: 15000 });
  135 |     await physicianOrderForm.click();
  136 | 
  137 |     return this;
  138 |   }
  139 | 
  140 | 
  141 | 
  142 |   async verifyLeadsCountIsGreaterThanOne() {
  143 |     await this.patientsCount.waitFor({
  144 |       state: 'visible',
  145 |       timeout: 15000
  146 |     });
  147 | 
  148 |     const n = Number((await this.patientsCount.innerText()).trim());
  149 |     expect(n).toBeGreaterThanOrEqual(1);
  150 |   }
  151 | }
  152 | 
```