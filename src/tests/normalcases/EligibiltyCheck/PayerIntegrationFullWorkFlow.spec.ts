import path from 'node:path';
import { test, expect, config } from '../../../fixtures/baseTest';
import { VisitBookingPage } from '../../../pages/VisitBookingPage';
import { PatientBMS } from '../../../utils/patientBms';
import { getRandomPatientId } from '../../../utils/csvDataReader';
import { PractitionerPage } from '../../../pages/PractitionerPage';


test('eligible patient', async ({ page, loginPage }) => {
    PatientBMS.clearCapturedPatient();
    await page.goto(config.payerUrl, { waitUntil: 'commit' });
    await page.waitForURL(/login/, { timeout: 30000 });
    await expect(page.locator('#user-id')).toBeVisible({ timeout: 30000 });
    await loginPage.login(config.cmoB6, config.cmoPassword);
    await loginPage.selectFDRole();
    await loginPage.continueRole();
    await expect(page).toHaveURL(/clinicaldiary/, { timeout: 5000 });
    await page.goto(config.payerVisitBookingUrl, { waitUntil: 'commit' });
    await expect(page.locator('#clinic-btn')).toBeVisible({ timeout: 30000 });
    const p = new VisitBookingPage(page);
    await p.selectPayerFacility();
    await p.selectPayerClinic();
    await p.selectPayerDoctor();
    await p.bookNextAvailableTimeSlot();
    const id = getRandomPatientId(path.resolve('src/test-data/BMS.csv'));
    PatientBMS.setPatientId(id);
    await p.EligibilityCheck(id);
    await p.selectVisitType2();
    await p.sendRequestAndWaitForResponse();
    PatientBMS.markEligibilityCompleted();

    const capturedPatient = PatientBMS.getCapturedPatient();
    console.log(
        `✅ Eligibility patient saved for Predetermination: ${capturedPatient.patientName} | ${capturedPatient.patientId}`
    );
});

test('PredetermenationMultiOrders', async ({ page, loginPage }) => {
    const patient = PatientBMS.getCapturedPatient();
    console.log(
        `🔎 Multi-orders Predetermination patient: ${patient.patientName} | ${patient.patientId} | BMS: ${patient.bms}`
    );

    await page.goto(config.payerUrl, { waitUntil: 'commit' });
    await expect(page.locator('#user-id')).toBeVisible({ timeout: 30000 });
    await loginPage.login(config.AlArabDoctorUserName, config.AlArabDoctorPassword);

    const practitioner = new PractitionerPage(page);
    await practitioner.selectPatient(patient.patientName, patient.patientId);
    await practitioner.selectPhysicianOrderFormUHI();

    // Diagnosis: Acute headache, Acute ST elevation myocardial infarction, and Gastroparesis.
    await practitioner.selectAcuteHeadacheDiagnosis();
    await practitioner.completeAcuteHeadacheDiagnosisDetails();
    await practitioner.recordAcuteHeadacheDiagnosis();

    await practitioner.selectAcuteSTElevationMyocardialInfarctionDiagnosis();
    await practitioner.completeAcuteSTElevationMyocardialInfarctionDiagnosisDetails();
    await practitioner.recordAcuteSTElevationMyocardialInfarctionDiagnosis();

    await practitioner.selectGastroparesisDiagnosis();
    await practitioner.completeGastroparesisDiagnosisDetails();
    await practitioner.recordGastroparesisDiagnosis();

    // Lab orders: CBC, Serum Albumin, and Serum Creatinine.
    await practitioner.selectCBCLabOrder();
    await practitioner.selectSerumAlbuminLabOrder();
    await practitioner.selectSerumCreatinineLabOrder();

    // Radiology orders: CT of larynx, Chest x-ray (one view), and CT of kidney.
    await practitioner.selectCTOfLarynxRadiologyOrder();
    await practitioner.selectChestXrayOneViewRadiologyOrder();
    await practitioner.selectCTOfKidneyRadiologyOrder();

    // Prescription orders: CLOPAM 2mg,PARACETAMOL 500mg and CLOPRAM 10mg.
    await practitioner.selectCLOPAM2mgPrescriptionOrder();
    await practitioner.selectParacetamol500mgPrescriptionOrder();
    await practitioner.selectCLOPRAM10mgPrescriptionOrder();

    // Submit the predetermination orders to the payer.
    await practitioner.submitPredeterminationOrdersToPayer();
});