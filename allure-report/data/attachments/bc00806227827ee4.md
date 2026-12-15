# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: normalcases\EligibiltyCheck\Predetermination.spec.ts >> predetermination orders
- Location: src\tests\normalcases\EligibiltyCheck\Predetermination.spec.ts:5:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /clinicaldiary/
Received string:  "http://100.74.6.62/payer/#/user/leads"
Timeout: 30000ms

Call log:
  - Expect "toHaveURL" with timeout 30000ms
    4 × locator resolved to <html lang="en" dir="ltr">…</html>
      - unexpected value "http://100.74.6.62/payer/#/login"
    55 × locator resolved to <html lang="en" dir="ltr">…</html>
       - unexpected value "http://100.74.6.62/payer/#/user/leads"

```

```yaml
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
- text: Patients Find a patient My patients Group by None Class Outpatient 13
- checkbox
- text: Facility El Arab Center - UAT
- checkbox
- text: Referral basis My patients 13
- checkbox
- text: Referred to me 0
- checkbox
- text: Self assigned 0
- checkbox
- text: Conditions Allergy tag/حالات حساسية . 0
- checkbox
- text: critical/ الحالات الحرجة . 0
- checkbox
- text: Vitals Recorded /العلامات الحيوية المسجلة 0
- checkbox
- text: Referred Patient/مريض إحالة 5
- checkbox
- text: VIP Patient 1
- checkbox
- text: Annual Check-Up Form/حالات كشف فحص شامل متكاملة 0
- checkbox
- text: Student Check-up/فحص طلاب المدارس 0
- checkbox
- text: Hemodialysis sessions planned/جلسات غسيل الكلى المخطط لها 0
- checkbox
- text: Hemodialysis requeste/طلب غسيل الكلىd 0
- checkbox
- text: Green / Urgent(عاجل) 0
- checkbox
- text: Red / Resuscitation(انعاش ) 0
- checkbox
- text: Yellow / Emergency(طارئ) 0
- checkbox
- text: Unassigned 0
- checkbox
- text: Annual Checkup/حالات فحص شامل 7
- checkbox
- text: Blue / Semi-urgent 0
- checkbox
- text: White / Non urgent 0
- checkbox
- text: op cons test 0
- checkbox
- text: Pre-Anesthesia/ Sedation Record 0
- checkbox
- text: COVID 19/حالات إشتباه كورونا . 0
- checkbox
- text: ER Physician's Assessment/ تقييم طبيب الطوارئ 0
- checkbox
- text: نموذج إعادة تقييم خطة الرعاية التمريضية 0
- checkbox
- text: Death 0
- checkbox
- text: Discharge Summary/ ملخص الخروج 0
- checkbox
- text: Intra-operative Anesthesia/Sedation Record 0
- checkbox
- text: Post anesthesia Sedation Recovery physician Assessment لتقييم الطبي بعد الإفاقة/ التهدئة 0
- checkbox
- text: Operative Report 0
- checkbox
- text: Consultation Completed/حالات كشف طبيب مكتملة 0
- checkbox
- text: OP Cons test 0
- checkbox
- text: Discharge Discharge advice prepared 0
- checkbox
- text: Discharge iniated 0
- checkbox
- text: Patient Practitioner Patient tags Location Admitted date
- img
- paragraph: ملك باسم بدرالدين حسن على حسن
- paragraph: A100055424, 15Y F,
- paragraph: Family Doctor
- paragraph: Family Medicine Splty
- paragraph: Family Medicine
- paragraph: El Arab Center - UAT
- paragraph: 15 Nov 2026 03:19 pm
- paragraph: ماسة اشرف ابراهيم مسعد فهيد
- paragraph: C100050602, 9Y F,
- paragraph: Family Doctor
- paragraph: Family Medicine Splty
- paragraph: Family Medicine
- paragraph: El Arab Center - UAT
- paragraph: 15 Nov 2026 03:09 pm
- paragraph: ابراهيم احمد ابراهيم محمد عبدالله
- paragraph: A100054347, 26Y M,
- paragraph: Family Doctor
- paragraph: Family Medicine Splty
- paragraph: Family Medicine
- paragraph: El Arab Center - UAT
- paragraph: 15 Nov 2026 02:24 pm
- paragraph: مها محمد ابراهيم ابراهيم
- paragraph: C100052749, 69Y F,
- paragraph: Family Doctor
- paragraph: Family Medicine Splty
- paragraph: Family Medicine
- paragraph: El Arab Center - UAT
- paragraph: 15 Nov 2026 02:19 pm
- paragraph: يحيى حسين محمد عبدالمعطى رزق
- paragraph: A100068161, 13Y M,
- paragraph: Family Doctor
- paragraph: Family Medicine Splty
- paragraph: Family Medicine
- paragraph: El Arab Center - UAT
- paragraph: 15 Nov 2026 01:05 pm
- paragraph: محمد عادل عبده متولى
- paragraph: C100035960, 47Y M,
- paragraph: Family Doctor
- paragraph: Family Medicine Splty
- paragraph: Family Medicine
- paragraph: El Arab Center - UAT
- paragraph: 15 Nov 2026 01:01 pm
- text: Physician’s Order Form/ أوامر الطبيب Add shortcut
- paragraph: يوسف ياسر السعيد محمود عثمان
- paragraph: A100061883, 9Y M,
- paragraph: Family Doctor
- paragraph: Family Medicine Splty
- paragraph: Family Medicine
- paragraph: El Arab Center - UAT
- paragraph: 15 Nov 2026 12:50 pm
- paragraph: عمار محمود مرعى العدل السيد
- paragraph: A100058437, 25Y M,
- paragraph: Family Doctor
- paragraph: Family Medicine Splty
- paragraph: Family Medicine
- paragraph: El Arab Center - UAT
- paragraph: 15 Nov 2026 12:23 pm
- paragraph: محمد جابر عبده حسانين
- paragraph: A100056437, 53Y M,
- paragraph: Family Doctor
- paragraph: Family Medicine Splty
- paragraph: Family Medicine
- paragraph: El Arab Center - UAT
- paragraph: 15 Nov 2026 12:21 pm
- paragraph: ناريمان كامل محمد احمد الكنانى
- paragraph: A100061152, 10Y F,
- paragraph: Family Doctor
- paragraph: Family Medicine Splty
- paragraph: Family Medicine
- paragraph: El Arab Center - UAT
- paragraph: 15 Nov 2026 12:05 pm
- paragraph: معاذ يوسف محمد السيد الغزناوى
- paragraph: A100064466, 9Y M,
- paragraph: Family Doctor
- paragraph: Family Medicine Splty
- paragraph: Family Medicine
- paragraph: El Arab Center - UAT
- paragraph: 15 Nov 2026 11:01 am
- paragraph: مالك هيثم ابراهيم ابراهيم الناغى
- paragraph: A100051859, 13Y M,
- paragraph: Family Doctor
- paragraph: Family Medicine Splty
- paragraph: Family Medicine
- paragraph: El Arab Center - UAT
- paragraph: 15 Nov 2026 10:59 am
- paragraph: يوسف اسلام متولى غريب السقا
- paragraph: A100067537, 13Y M,
- paragraph: Family Doctor
- paragraph: Family Medicine Splty
- paragraph: Family Medicine
- paragraph: El Arab Center - UAT
- paragraph: 15 Nov 2026 10:42 am
- paragraph: None
- paragraph: Admitted doctor
- paragraph: Attending doctor
- paragraph: Location
- paragraph: Speciality
```

# Test source

```ts
  1  | import { test, expect, config } from '../../../fixtures/baseTest';
  2  | import { PractitionerPage } from '../../../pages/PractitionerPage';
  3  | import { PatientBMS } from '../../../utils/patientBms';
  4  | 
  5  | test('predetermination orders', async ({ page, loginPage }) => {
  6  |   const patient = PatientBMS.getCapturedPatient();
  7  |   console.log(
  8  |     `🔎 Predetermination patient: ${patient.patientName} | ${patient.patientId} | BMS: ${patient.bms}`
  9  |   );
  10 |   await page.goto(config.payerUrl, { waitUntil: 'commit' });
  11 |   await expect(page.locator('#user-id')).toBeVisible({ timeout: 30000 });
  12 |   await loginPage.login(config.elNasrDoctorUser, config.elNasrDoctorPassword);
  13 |   const practitioner = new PractitionerPage(page);
> 14 |   await expect(page).toHaveURL(/clinicaldiary/, { timeout: 30000 });
     |                      ^ Error: expect(page).toHaveURL(expected) failed
  15 |   await practitioner.selectPatient(patient.patientName, patient.patientId);
  16 |   await practitioner.startConsultation();
  17 |   await practitioner.createOrder();
  18 | });
```