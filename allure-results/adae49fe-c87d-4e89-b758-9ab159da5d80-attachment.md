# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: normalcases\EligibiltyCheck\Predetermination.spec.ts >> predetermination orders
- Location: src\tests\normalcases\EligibiltyCheck\Predetermination.spec.ts:5:5

# Error details

```
TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('#role_clinic') to be visible

```

# Page snapshot

```yaml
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
            - generic [ref=e62]: "13"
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
            - generic [ref=e78]: "13"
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
            - generic [ref=e130]: "5"
            - checkbox [ref=e134]
          - generic [ref=e135] [cursor=pointer]:
            - generic [ref=e138]: VIP Patient
            - generic [ref=e139]: "1"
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
            - generic [ref=e220]: "7"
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
              - paragraph [ref=e389]: ملك باسم بدرالدين حسن على حسن
              - paragraph [ref=e390]: A100055424, 15Y F,
            - generic [ref=e391]:
              - paragraph [ref=e392]: Family Doctor
              - paragraph [ref=e393]: Family Medicine Splty
            - generic [ref=e397]:
              - paragraph [ref=e398]: Family Medicine
              - paragraph [ref=e399]: El Arab Center - UAT
            - paragraph [ref=e401]: 15 Nov 2026 03:19 pm
          - generic [ref=e403] [cursor=pointer]:
            - generic [ref=e406]:
              - paragraph [ref=e407]: ماسة اشرف ابراهيم مسعد فهيد
              - paragraph [ref=e408]: C100050602, 9Y F,
            - generic [ref=e409]:
              - paragraph [ref=e410]: Family Doctor
              - paragraph [ref=e411]: Family Medicine Splty
            - generic [ref=e413]:
              - paragraph [ref=e414]: Family Medicine
              - paragraph [ref=e415]: El Arab Center - UAT
            - paragraph [ref=e417]: 15 Nov 2026 03:09 pm
          - generic [ref=e419] [cursor=pointer]:
            - generic [ref=e422]:
              - paragraph [ref=e423]: ابراهيم احمد ابراهيم محمد عبدالله
              - paragraph [ref=e424]: A100054347, 26Y M,
            - generic [ref=e425]:
              - paragraph [ref=e426]: Family Doctor
              - paragraph [ref=e427]: Family Medicine Splty
            - generic [ref=e429]:
              - paragraph [ref=e430]: Family Medicine
              - paragraph [ref=e431]: El Arab Center - UAT
            - paragraph [ref=e433]: 15 Nov 2026 02:24 pm
          - generic [ref=e435] [cursor=pointer]:
            - generic [ref=e438]:
              - paragraph [ref=e439]: مها محمد ابراهيم ابراهيم
              - paragraph [ref=e440]: C100052749, 69Y F,
            - generic [ref=e441]:
              - paragraph [ref=e442]: Family Doctor
              - paragraph [ref=e443]: Family Medicine Splty
            - generic [ref=e445]:
              - paragraph [ref=e446]: Family Medicine
              - paragraph [ref=e447]: El Arab Center - UAT
            - paragraph [ref=e449]: 15 Nov 2026 02:19 pm
          - generic [ref=e451] [cursor=pointer]:
            - generic [ref=e454]:
              - paragraph [ref=e455]: يحيى حسين محمد عبدالمعطى رزق
              - paragraph [ref=e456]: A100068161, 13Y M,
            - generic [ref=e457]:
              - paragraph [ref=e458]: Family Doctor
              - paragraph [ref=e459]: Family Medicine Splty
            - generic [ref=e463]:
              - paragraph [ref=e464]: Family Medicine
              - paragraph [ref=e465]: El Arab Center - UAT
            - paragraph [ref=e467]: 15 Nov 2026 01:05 pm
          - generic [ref=e469] [cursor=pointer]:
            - generic [ref=e472]:
              - paragraph [ref=e473]: محمد عادل عبده متولى
              - paragraph [ref=e474]: C100035960, 47Y M,
            - generic [ref=e475]:
              - paragraph [ref=e476]: Family Doctor
              - paragraph [ref=e477]: Family Medicine Splty
            - generic [ref=e479]:
              - paragraph [ref=e480]: Family Medicine
              - paragraph [ref=e481]: El Arab Center - UAT
            - paragraph [ref=e483]: 15 Nov 2026 01:01 pm
            - generic [ref=e485]:
              - generic [ref=e486]: Physician’s Order Form/ أوامر الطبيب
              - generic [ref=e487]: Add shortcut
          - generic [ref=e489] [cursor=pointer]:
            - generic [ref=e492]:
              - paragraph [ref=e493]: يوسف ياسر السعيد محمود عثمان
              - paragraph [ref=e494]: A100061883, 9Y M,
            - generic [ref=e495]:
              - paragraph [ref=e496]: Family Doctor
              - paragraph [ref=e497]: Family Medicine Splty
            - generic [ref=e503]:
              - paragraph [ref=e504]: Family Medicine
              - paragraph [ref=e505]: El Arab Center - UAT
            - paragraph [ref=e507]: 15 Nov 2026 12:50 pm
          - generic [ref=e509] [cursor=pointer]:
            - generic [ref=e512]:
              - paragraph [ref=e513]: عمار محمود مرعى العدل السيد
              - paragraph [ref=e514]: A100058437, 25Y M,
            - generic [ref=e515]:
              - paragraph [ref=e516]: Family Doctor
              - paragraph [ref=e517]: Family Medicine Splty
            - generic [ref=e521]:
              - paragraph [ref=e522]: Family Medicine
              - paragraph [ref=e523]: El Arab Center - UAT
            - paragraph [ref=e525]: 15 Nov 2026 12:23 pm
          - generic [ref=e527] [cursor=pointer]:
            - generic [ref=e530]:
              - paragraph [ref=e531]: محمد جابر عبده حسانين
              - paragraph [ref=e532]: A100056437, 53Y M,
            - generic [ref=e533]:
              - paragraph [ref=e534]: Family Doctor
              - paragraph [ref=e535]: Family Medicine Splty
            - generic [ref=e537]:
              - paragraph [ref=e538]: Family Medicine
              - paragraph [ref=e539]: El Arab Center - UAT
            - paragraph [ref=e541]: 15 Nov 2026 12:21 pm
          - generic [ref=e543] [cursor=pointer]:
            - generic [ref=e546]:
              - paragraph [ref=e547]: ناريمان كامل محمد احمد الكنانى
              - paragraph [ref=e548]: A100061152, 10Y F,
            - generic [ref=e549]:
              - paragraph [ref=e550]: Family Doctor
              - paragraph [ref=e551]: Family Medicine Splty
            - generic [ref=e555]:
              - paragraph [ref=e556]: Family Medicine
              - paragraph [ref=e557]: El Arab Center - UAT
            - paragraph [ref=e559]: 15 Nov 2026 12:05 pm
          - generic [ref=e561] [cursor=pointer]:
            - generic [ref=e564]:
              - paragraph [ref=e565]: معاذ يوسف محمد السيد الغزناوى
              - paragraph [ref=e566]: A100064466, 9Y M,
            - generic [ref=e567]:
              - paragraph [ref=e568]: Family Doctor
              - paragraph [ref=e569]: Family Medicine Splty
            - generic [ref=e577]:
              - paragraph [ref=e578]: Family Medicine
              - paragraph [ref=e579]: El Arab Center - UAT
            - paragraph [ref=e581]: 15 Nov 2026 11:01 am
          - generic [ref=e583] [cursor=pointer]:
            - generic [ref=e586]:
              - paragraph [ref=e587]: مالك هيثم ابراهيم ابراهيم الناغى
              - paragraph [ref=e588]: A100051859, 13Y M,
            - generic [ref=e589]:
              - paragraph [ref=e590]: Family Doctor
              - paragraph [ref=e591]: Family Medicine Splty
            - generic [ref=e597]:
              - paragraph [ref=e598]: Family Medicine
              - paragraph [ref=e599]: El Arab Center - UAT
            - paragraph [ref=e601]: 15 Nov 2026 10:59 am
          - generic [ref=e603] [cursor=pointer]:
            - generic [ref=e606]:
              - paragraph [ref=e607]: يوسف اسلام متولى غريب السقا
              - paragraph [ref=e608]: A100067537, 13Y M,
            - generic [ref=e609]:
              - paragraph [ref=e610]: Family Doctor
              - paragraph [ref=e611]: Family Medicine Splty
            - generic [ref=e617]:
              - paragraph [ref=e618]: Family Medicine
              - paragraph [ref=e619]: El Arab Center - UAT
            - paragraph [ref=e621]: 15 Nov 2026 10:42 am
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
> 48  |     await this.clinicianRole.waitFor({
      |                              ^ TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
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