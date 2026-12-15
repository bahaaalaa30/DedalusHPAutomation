# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: normalcases\EligibiltyCheck\Predetermination.spec.ts >> PredetermenationMultiOrders
- Location: src\tests\normalcases\EligibiltyCheck\Predetermination.spec.ts:31:5

# Error details

```
Error: Expected exactly one patient matching name "ابراهيم محمد سيد محمد حسن" and ID "A100067711". Found 0.

expect(received).toHaveLength(expected)

Expected length: 1
Received length: 0
Received array:  []
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e4]:
    - generic [ref=e6]:
      - img [ref=e9] [cursor=pointer]
      - img [ref=e12] [cursor=pointer]
      - img [ref=e15] [cursor=pointer]
      - img [ref=e18] [cursor=pointer]
    - generic [ref=e20]:
      - generic [ref=e23]:
        - textbox "Search for patients by name/mobile number/ UHID/ Insurance ID" [ref=e26]
        - generic [ref=e27]:
          - generic [ref=e28]:
            - text: Language
            - generic [ref=e29] [cursor=pointer]: English
          - generic [ref=e31]:
            - text: Governance
            - generic [ref=e32] [cursor=pointer]: Port Said
          - generic [ref=e34]:
            - text: Facility
            - generic [ref=e35] [cursor=pointer]: El Arab Center - UAT
          - generic [ref=e37] [cursor=pointer]: FD
      - generic [ref=e43]:
        - generic [ref=e44]: Patients
        - generic [ref=e45]:
          - generic [ref=e46]:
            - generic [ref=e47] [cursor=pointer]: Find a patient
            - generic [ref=e48] [cursor=pointer]: My patients
          - generic [ref=e49]:
            - text: Group by
            - generic [ref=e50] [cursor=pointer]: None
      - generic [ref=e52]:
        - generic [ref=e56]:
          - generic [ref=e57]:
            - generic [ref=e58]: Class
            - generic [ref=e59] [cursor=pointer]:
              - generic [ref=e61]: Outpatient
              - generic [ref=e62]: "5"
              - checkbox [ref=e66]
          - generic [ref=e67]:
            - generic [ref=e68]: Facility
            - generic [ref=e69] [cursor=pointer]:
              - generic [ref=e70]: El Arab Center - UAT
              - checkbox [ref=e73]
          - generic [ref=e74]:
            - generic [ref=e75]: Referral basis
            - generic [ref=e76] [cursor=pointer]:
              - generic [ref=e77]: My patients
              - generic [ref=e78]: "5"
              - checkbox [ref=e82]
            - generic [ref=e83] [cursor=pointer]:
              - generic [ref=e84]: Referred to me
              - generic [ref=e85]: "0"
              - checkbox [ref=e89]
            - generic [ref=e90] [cursor=pointer]:
              - generic [ref=e91]: Self assigned
              - generic [ref=e92]: "0"
              - checkbox [ref=e96]
          - generic [ref=e97]:
            - generic [ref=e98]: Conditions
            - generic [ref=e99] [cursor=pointer]:
              - generic [ref=e102]: Allergy tag/حالات حساسية .
              - generic [ref=e103]: "0"
              - checkbox [ref=e107]
            - generic [ref=e108] [cursor=pointer]:
              - generic [ref=e111]: critical/ الحالات الحرجة .
              - generic [ref=e112]: "0"
              - checkbox [ref=e116]
            - generic [ref=e117] [cursor=pointer]:
              - generic [ref=e120]: Vitals Recorded /العلامات الحيوية المسجلة
              - generic [ref=e121]: "0"
              - checkbox [ref=e125]
            - generic [ref=e126] [cursor=pointer]:
              - generic [ref=e129]: Referred Patient/مريض إحالة
              - generic [ref=e130]: "0"
              - checkbox [ref=e134]
            - generic [ref=e135] [cursor=pointer]:
              - generic [ref=e138]: VIP Patient
              - generic [ref=e139]: "0"
              - checkbox [ref=e143]
            - generic [ref=e144] [cursor=pointer]:
              - generic [ref=e147]: Annual Check-Up Form/حالات كشف فحص شامل متكاملة
              - generic [ref=e148]: "0"
              - checkbox [ref=e152]
            - generic [ref=e153] [cursor=pointer]:
              - generic [ref=e156]: Student Check-up/فحص طلاب المدارس
              - generic [ref=e157]: "0"
              - checkbox [ref=e161]
            - generic [ref=e162] [cursor=pointer]:
              - generic [ref=e165]: Hemodialysis sessions planned/جلسات غسيل الكلى المخطط لها
              - generic [ref=e166]: "0"
              - checkbox [ref=e170]
            - generic [ref=e171] [cursor=pointer]:
              - generic [ref=e174]: Hemodialysis requeste/طلب غسيل الكلىd
              - generic [ref=e175]: "0"
              - checkbox [ref=e179]
            - generic [ref=e180] [cursor=pointer]:
              - generic [ref=e183]: Green / Urgent(عاجل)
              - generic [ref=e184]: "0"
              - checkbox [ref=e188]
            - generic [ref=e189] [cursor=pointer]:
              - generic [ref=e192]: Red / Resuscitation(انعاش )
              - generic [ref=e193]: "0"
              - checkbox [ref=e197]
            - generic [ref=e198] [cursor=pointer]:
              - generic [ref=e201]: Yellow / Emergency(طارئ)
              - generic [ref=e202]: "0"
              - checkbox [ref=e206]
            - generic [ref=e207] [cursor=pointer]:
              - generic [ref=e210]: Unassigned
              - generic [ref=e211]: "0"
              - checkbox [ref=e215]
            - generic [ref=e216] [cursor=pointer]:
              - generic [ref=e219]: Annual Checkup/حالات فحص شامل
              - generic [ref=e220]: "4"
              - checkbox [ref=e224]
            - generic [ref=e225] [cursor=pointer]:
              - generic [ref=e228]: Blue / Semi-urgent
              - generic [ref=e229]: "0"
              - checkbox [ref=e233]
            - generic [ref=e234] [cursor=pointer]:
              - generic [ref=e237]: White / Non urgent
              - generic [ref=e238]: "0"
              - checkbox [ref=e242]
            - generic [ref=e243] [cursor=pointer]:
              - generic [ref=e246]: op cons test
              - generic [ref=e247]: "0"
              - checkbox [ref=e251]
            - generic [ref=e252] [cursor=pointer]:
              - generic [ref=e255]: Pre-Anesthesia/ Sedation Record
              - generic [ref=e256]: "0"
              - checkbox [ref=e260]
            - generic [ref=e261] [cursor=pointer]:
              - generic [ref=e264]: COVID 19/حالات إشتباه كورونا .
              - generic [ref=e265]: "0"
              - checkbox [ref=e269]
            - generic [ref=e270] [cursor=pointer]:
              - generic [ref=e273]: ER Physician's Assessment/ تقييم طبيب الطوارئ
              - generic [ref=e274]: "0"
              - checkbox [ref=e278]
            - generic [ref=e279] [cursor=pointer]:
              - generic [ref=e282]: نموذج إعادة تقييم خطة الرعاية التمريضية
              - generic [ref=e283]: "0"
              - checkbox [ref=e287]
            - generic [ref=e288] [cursor=pointer]:
              - generic [ref=e291]: Death
              - generic [ref=e292]: "0"
              - checkbox [ref=e296]
            - generic [ref=e297] [cursor=pointer]:
              - generic [ref=e300]: Discharge Summary/ ملخص الخروج
              - generic [ref=e301]: "0"
              - checkbox [ref=e305]
            - generic [ref=e306] [cursor=pointer]:
              - generic [ref=e309]: Intra-operative Anesthesia/Sedation Record
              - generic [ref=e310]: "0"
              - checkbox [ref=e314]
            - generic [ref=e315] [cursor=pointer]:
              - generic [ref=e318]: Post anesthesia Sedation Recovery physician Assessment لتقييم الطبي بعد الإفاقة/ التهدئة
              - generic [ref=e319]: "0"
              - checkbox [ref=e323]
            - generic [ref=e324] [cursor=pointer]:
              - generic [ref=e327]: Operative Report
              - generic [ref=e328]: "0"
              - checkbox [ref=e332]
            - generic [ref=e333] [cursor=pointer]:
              - generic [ref=e336]: Consultation Completed/حالات كشف طبيب مكتملة
              - generic [ref=e337]: "0"
              - checkbox [ref=e341]
            - generic [ref=e342] [cursor=pointer]:
              - generic [ref=e345]: OP Cons test
              - generic [ref=e346]: "0"
              - checkbox [ref=e350]
          - generic [ref=e351]:
            - generic [ref=e352]: Discharge
            - generic [ref=e353] [cursor=pointer]:
              - generic [ref=e355]: Discharge advice prepared
              - generic [ref=e356]: "0"
              - checkbox [ref=e360]
            - generic [ref=e361] [cursor=pointer]:
              - generic [ref=e363]: Discharge iniated
              - generic [ref=e364]: "0"
              - checkbox [ref=e368]
        - generic [ref=e373]:
          - generic [ref=e374]:
            - generic [ref=e375] [cursor=pointer]: Patient
            - generic [ref=e376] [cursor=pointer]: Practitioner
            - generic [ref=e377]: Patient tags
            - generic [ref=e378] [cursor=pointer]: Location
            - generic [ref=e379] [cursor=pointer]: Admitted date
          - generic [ref=e384]:
            - generic [ref=e385] [cursor=pointer]:
              - generic [ref=e388]:
                - paragraph [ref=e389]: ابراهيم محمد سيد محمد حسن
                - paragraph [ref=e390]: A100067711, 20Y M,
              - generic [ref=e391]:
                - paragraph [ref=e392]: Family Doctor
                - paragraph [ref=e393]: Family Medicine Splty
              - generic [ref=e397]:
                - paragraph [ref=e398]: Family Medicine
                - paragraph [ref=e399]: El Arab Center - UAT
              - paragraph [ref=e401]: 15 Dec 2026 03:44 pm
            - generic [ref=e403] [cursor=pointer]:
              - generic [ref=e406]:
                - paragraph [ref=e407]: دعاء السيد يونس احمد حسين
                - paragraph [ref=e408]: A100069485, 36Y F,
              - generic [ref=e409]:
                - paragraph [ref=e410]: Family Doctor
                - paragraph [ref=e411]: Family Medicine Splty
              - generic [ref=e413]:
                - paragraph [ref=e414]: Family Medicine
                - paragraph [ref=e415]: El Arab Center - UAT
              - paragraph [ref=e417]: 15 Dec 2026 03:37 pm
            - generic [ref=e419] [cursor=pointer]:
              - generic [ref=e422]:
                - paragraph [ref=e423]: ماسه عبداللطيف احمد عبده عبدالحميد
                - paragraph [ref=e424]: A100059695, 10Y F,
              - generic [ref=e425]:
                - paragraph [ref=e426]: Family Doctor
                - paragraph [ref=e427]: Family Medicine Splty
              - generic [ref=e431]:
                - paragraph [ref=e432]: Family Medicine
                - paragraph [ref=e433]: El Arab Center - UAT
              - paragraph [ref=e435]: 15 Dec 2026 03:22 pm
            - generic [ref=e437] [cursor=pointer]:
              - generic [ref=e440]:
                - paragraph [ref=e441]: علاء عمران محمود محمد هريدى
                - paragraph [ref=e442]: A100048266, 62Y M,
              - generic [ref=e443]:
                - paragraph [ref=e444]: Family Doctor
                - paragraph [ref=e445]: Family Medicine Splty
              - generic [ref=e449]:
                - paragraph [ref=e450]: Family Medicine
                - paragraph [ref=e451]: El Arab Center - UAT
              - paragraph [ref=e453]: 15 Dec 2026 03:13 pm
            - generic [ref=e455] [cursor=pointer]:
              - generic [ref=e458]:
                - paragraph [ref=e459]: كريم محمد حسنين حسنين محمد دحروج
                - paragraph [ref=e460]: A100069156, 10Y M,
              - generic [ref=e461]:
                - paragraph [ref=e462]: Family Doctor
                - paragraph [ref=e463]: Family Medicine Splty
              - generic [ref=e467]:
                - paragraph [ref=e468]: Family Medicine
                - paragraph [ref=e469]: El Arab Center - UAT
              - paragraph [ref=e471]: 15 Dec 2026 02:44 pm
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
  - paragraph [ref=e478]: Login Successfull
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
      |       ^ Error: Expected exactly one patient matching name "ابراهيم محمد سيد محمد حسن" and ID "A100067711". Found 0.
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