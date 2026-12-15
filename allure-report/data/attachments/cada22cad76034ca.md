# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: normalcases\EligibiltyCheck\Predetermination.spec.ts >> FullPredOrder
- Location: src\tests\normalcases\EligibiltyCheck\Predetermination.spec.ts:30:5

# Error details

```
Error: Expected exactly one patient matching name "هاله غريب يونس محمد" and ID "A100061182". Found 0.

expect(received).toHaveLength(expected)

Expected length: 1
Received length: 0
Received array:  []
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
      - generic [ref=e47]: Patients
      - generic [ref=e48]:
        - generic [ref=e49]:
          - generic [ref=e50] [cursor=pointer]: Find a patient
          - generic [ref=e51] [cursor=pointer]: My patients
        - generic [ref=e52]:
          - text: Group by
          - generic [ref=e53] [cursor=pointer]: None
    - generic [ref=e55]:
      - generic [ref=e59]:
        - generic [ref=e60]:
          - generic [ref=e61]: Class
          - generic [ref=e62] [cursor=pointer]:
            - generic [ref=e64]: Outpatient
            - generic [ref=e65]: "1"
            - checkbox [ref=e69]
        - generic [ref=e70]:
          - generic [ref=e71]: Facility
          - generic [ref=e72] [cursor=pointer]:
            - generic [ref=e73]: El Arab Center - UAT
            - checkbox [ref=e76]
        - generic [ref=e77]:
          - generic [ref=e78]: Referral basis
          - generic [ref=e79] [cursor=pointer]:
            - generic [ref=e80]: My patients
            - generic [ref=e81]: "1"
            - checkbox [ref=e85]
          - generic [ref=e86] [cursor=pointer]:
            - generic [ref=e87]: Referred to me
            - generic [ref=e88]: "0"
            - checkbox [ref=e92]
          - generic [ref=e93] [cursor=pointer]:
            - generic [ref=e94]: Self assigned
            - generic [ref=e95]: "0"
            - checkbox [ref=e99]
        - generic [ref=e100]:
          - generic [ref=e101]: Conditions
          - generic [ref=e102] [cursor=pointer]:
            - generic [ref=e105]: Allergy tag/حالات حساسية .
            - generic [ref=e106]: "0"
            - checkbox [ref=e110]
          - generic [ref=e111] [cursor=pointer]:
            - generic [ref=e114]: critical/ الحالات الحرجة .
            - generic [ref=e115]: "0"
            - checkbox [ref=e119]
          - generic [ref=e120] [cursor=pointer]:
            - generic [ref=e123]: Vitals Recorded /العلامات الحيوية المسجلة
            - generic [ref=e124]: "0"
            - checkbox [ref=e128]
          - generic [ref=e129] [cursor=pointer]:
            - generic [ref=e132]: Referred Patient/مريض إحالة
            - generic [ref=e133]: "0"
            - checkbox [ref=e137]
          - generic [ref=e138] [cursor=pointer]:
            - generic [ref=e141]: VIP Patient
            - generic [ref=e142]: "0"
            - checkbox [ref=e146]
          - generic [ref=e147] [cursor=pointer]:
            - generic [ref=e150]: Annual Check-Up Form/حالات كشف فحص شامل متكاملة
            - generic [ref=e151]: "0"
            - checkbox [ref=e155]
          - generic [ref=e156] [cursor=pointer]:
            - generic [ref=e159]: Student Check-up/فحص طلاب المدارس
            - generic [ref=e160]: "0"
            - checkbox [ref=e164]
          - generic [ref=e165] [cursor=pointer]:
            - generic [ref=e168]: Hemodialysis sessions planned/جلسات غسيل الكلى المخطط لها
            - generic [ref=e169]: "0"
            - checkbox [ref=e173]
          - generic [ref=e174] [cursor=pointer]:
            - generic [ref=e177]: Hemodialysis requeste/طلب غسيل الكلىd
            - generic [ref=e178]: "0"
            - checkbox [ref=e182]
          - generic [ref=e183] [cursor=pointer]:
            - generic [ref=e186]: Green / Urgent(عاجل)
            - generic [ref=e187]: "0"
            - checkbox [ref=e191]
          - generic [ref=e192] [cursor=pointer]:
            - generic [ref=e195]: Red / Resuscitation(انعاش )
            - generic [ref=e196]: "0"
            - checkbox [ref=e200]
          - generic [ref=e201] [cursor=pointer]:
            - generic [ref=e204]: Yellow / Emergency(طارئ)
            - generic [ref=e205]: "0"
            - checkbox [ref=e209]
          - generic [ref=e210] [cursor=pointer]:
            - generic [ref=e213]: Unassigned
            - generic [ref=e214]: "0"
            - checkbox [ref=e218]
          - generic [ref=e219] [cursor=pointer]:
            - generic [ref=e222]: Annual Checkup/حالات فحص شامل
            - generic [ref=e223]: "0"
            - checkbox [ref=e227]
          - generic [ref=e228] [cursor=pointer]:
            - generic [ref=e231]: Blue / Semi-urgent
            - generic [ref=e232]: "0"
            - checkbox [ref=e236]
          - generic [ref=e237] [cursor=pointer]:
            - generic [ref=e240]: White / Non urgent
            - generic [ref=e241]: "0"
            - checkbox [ref=e245]
          - generic [ref=e246] [cursor=pointer]:
            - generic [ref=e249]: op cons test
            - generic [ref=e250]: "0"
            - checkbox [ref=e254]
          - generic [ref=e255] [cursor=pointer]:
            - generic [ref=e258]: Pre-Anesthesia/ Sedation Record
            - generic [ref=e259]: "0"
            - checkbox [ref=e263]
          - generic [ref=e264] [cursor=pointer]:
            - generic [ref=e267]: COVID 19/حالات إشتباه كورونا .
            - generic [ref=e268]: "0"
            - checkbox [ref=e272]
          - generic [ref=e273] [cursor=pointer]:
            - generic [ref=e276]: ER Physician's Assessment/ تقييم طبيب الطوارئ
            - generic [ref=e277]: "0"
            - checkbox [ref=e281]
          - generic [ref=e282] [cursor=pointer]:
            - generic [ref=e285]: نموذج إعادة تقييم خطة الرعاية التمريضية
            - generic [ref=e286]: "0"
            - checkbox [ref=e290]
          - generic [ref=e291] [cursor=pointer]:
            - generic [ref=e294]: Death
            - generic [ref=e295]: "0"
            - checkbox [ref=e299]
          - generic [ref=e300] [cursor=pointer]:
            - generic [ref=e303]: Discharge Summary/ ملخص الخروج
            - generic [ref=e304]: "0"
            - checkbox [ref=e308]
          - generic [ref=e309] [cursor=pointer]:
            - generic [ref=e312]: Intra-operative Anesthesia/Sedation Record
            - generic [ref=e313]: "0"
            - checkbox [ref=e317]
          - generic [ref=e318] [cursor=pointer]:
            - generic [ref=e321]: Post anesthesia Sedation Recovery physician Assessment لتقييم الطبي بعد الإفاقة/ التهدئة
            - generic [ref=e322]: "0"
            - checkbox [ref=e326]
          - generic [ref=e327] [cursor=pointer]:
            - generic [ref=e330]: Operative Report
            - generic [ref=e331]: "0"
            - checkbox [ref=e335]
          - generic [ref=e336] [cursor=pointer]:
            - generic [ref=e339]: Consultation Completed/حالات كشف طبيب مكتملة
            - generic [ref=e340]: "0"
            - checkbox [ref=e344]
          - generic [ref=e345] [cursor=pointer]:
            - generic [ref=e348]: OP Cons test
            - generic [ref=e349]: "0"
            - checkbox [ref=e353]
        - generic [ref=e354]:
          - generic [ref=e355]: Discharge
          - generic [ref=e356] [cursor=pointer]:
            - generic [ref=e358]: Discharge advice prepared
            - generic [ref=e359]: "0"
            - checkbox [ref=e363]
          - generic [ref=e364] [cursor=pointer]:
            - generic [ref=e366]: Discharge iniated
            - generic [ref=e367]: "0"
            - checkbox [ref=e371]
      - generic [ref=e376]:
        - generic [ref=e377]:
          - generic [ref=e378] [cursor=pointer]: Patient
          - generic [ref=e379] [cursor=pointer]: Practitioner
          - generic [ref=e380]: Patient tags
          - generic [ref=e381] [cursor=pointer]: Location
          - generic [ref=e382] [cursor=pointer]: Admitted date
        - generic [ref=e388] [cursor=pointer]:
          - generic [ref=e391]:
            - paragraph [ref=e392]: ياسر محمد شكرى المنياوى
            - paragraph [ref=e393]: A100038154, 51Y M,
          - generic [ref=e394]:
            - paragraph [ref=e395]: Family Doctor
            - paragraph [ref=e396]: Family Medicine Splty
          - generic [ref=e398]:
            - paragraph [ref=e399]: Family Medicine
            - paragraph [ref=e400]: El Arab Center - UAT
          - paragraph [ref=e402]: 23 Nov 2026 11:28 am
    - generic:
      - generic:
        - generic:
          - generic:
            - paragraph: None
        - generic:
          - generic:
            - paragraph: Admitted doctor
        - generic:
          - generic:
            - paragraph: Attending doctor
        - generic:
          - generic:
            - paragraph: Location
        - generic:
          - generic:
            - paragraph: Speciality
```

# Test source

```ts
  4   |   private readonly patientsCountLocator: Locator;
  5   |   private readonly clinicFacilityMenuLocator: Locator;
  6   |   private readonly clinicFacilityOptionLocator: Locator;
  7   |   private readonly practitionerFilterLocator: Locator;
  8   |   private readonly firstPatientLocator: Locator;
  9   |   private readonly newDocumentButtonLocator: Locator;
  10  |   private readonly startConsultationButtonLocator: Locator;
  11  |   private readonly clinicianRoleRadioLocator: Locator;
  12  |   private readonly continueRoleButtonLocator: Locator;
  13  | 
  14  |   constructor(private readonly page: Page) {
  15  |     this.patientsCountLocator = page.locator(
  16  |       'xpath=/html/body/app-root/app-crm/div/div/app-crm-leads/div[2]/div/div[1]/app-crm-quick-filters/div/div/div[2]/div[2]/div[3]/div'
  17  |     );
  18  |     this.clinicFacilityMenuLocator = page.locator('#facility-menu');
  19  |     this.clinicianRoleRadioLocator = page.locator('#role_clinic');
  20  |     this.continueRoleButtonLocator = page.getByRole('button', {
  21  |       name: 'Continue',
  22  |       exact: true
  23  |     });
  24  |     this.clinicFacilityOptionLocator = page.locator(
  25  |       '#facility-menu-actions > div > div > div > div > div:nth-child(3)'
  26  |     );
  27  |     this.practitionerFilterLocator = page.locator(
  28  |       'body > app-root > app-crm > div > div > app-clinical-diary > div > div.diary-container > div.quick-filters > app-crm-quick-filters > div > div > div.quick-filter-list.ng-star-inserted > div:nth-child(2) > div.filter-name.has-count.no-icon'
  29  |     );
  30  |     this.firstPatientLocator = page
  31  |       .locator('div.col-patient div.patient-name > p.no-margin')
  32  |       .first();
  33  |     this.newDocumentButtonLocator = page.locator('div.new-actions.pointer');
  34  |     this.startConsultationButtonLocator = page.locator(
  35  |       'div.start-consult-dialog button.primary-button'
  36  |     );
  37  |   }
  38  | 
  39  |   async continueRole() {
  40  |     await expect(this.continueRoleButtonLocator).toBeEnabled({
  41  |       timeout: 10000
  42  |     });
  43  |     await this.continueRoleButtonLocator.click();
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
> 104 |     ).toHaveLength(1);
      |       ^ Error: Expected exactly one patient matching name "هاله غريب يونس محمد" and ID "A100061182". Found 0.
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
```