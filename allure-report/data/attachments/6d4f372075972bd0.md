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

Locator: locator('span.check').filter({ hasText: /^1 W$/ })
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('span.check').filter({ hasText: /^1 W$/ }) with timeout 15000ms
  - waiting for locator('span.check').filter({ hasText: /^1 W$/ })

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
- text: سع
- paragraph: سعيده عبدالقادر عبدالعاطى عثمان 69Y Female
- paragraph: A100046586
- img
- text: New Documents
- img
- text: Reports
- img
- text: No Clinical reports No clinical reports for this patient
- img
- img
- text: 10 ▾
- img
- text: Clinical Profile
- img
- text: No Clinical records No clinical records for this patient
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
- text: IP Visit 0 OP Visit 1 Emergency 0 Previous visits Nov 22 2026
- paragraph: Family Doctor
- paragraph: Family Medicine Splty
- paragraph: No reports available 06:59 pm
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
- paragraph: "2001014343740"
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
- text: سعيده عبدالقادر عبدالعاطى عثمان 69Y, Female, A100046586
- img
- img
- text: ICD11 Diagnosis MG31.1 Acute headache, not elsewhere classifiedP(Primary, Actual, Certain, 4 Weeks)
- img
- text: Lab Orders CBC(No)
- img
- text: Radiology Orders CT of larynx(No)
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
- text: Prescription Orders Past New
- textbox "search": CLOPAM
- text: CLOPAM 2mg Box 30 Tablets ( CLONAZEPAM ) CLOPAM 2MG TABLET ( CLONAZEPAM ) CLOPAM 2mg Box 30 Tablets ( CLONAZEPAM )
- paragraph: Charge 3.2Patient payable 3.2
- paragraph: Refill Prescription
- text: Prescription Type
- radio [checked]
- text: Quantity
- radio
- text: Strength
- paragraph:
  - text: Prescription Dose
  - superscript: "*"
- textbox: "1"
- combobox:
  - option "BOX30"
  - option "SACHET"
  - option "Strip of 10"
  - option "Tablet"
  - option "Tablet(s)" [selected]
- text: Route
- superscript: "*"
- radio
- text: BUCCAL
- radio
- text: OROPHARENGEAL
- radio [checked]
- text: BY MOUTH
- radio
- text: SUBLINGUAL Frequency
- superscript: "*"
- radio
- text: BID-Two Times a Day
- radio
- text: Continous 24 hours
- radio
- text: Every 24 Hours
- radio
- text: Once Daily Early Morning
- radio
- text: PRN Frequency
- radio
- text: STAT
- radio [checked]
- text: BID- Two Times a Day After Meals
- radio
- text: Every One Week
- radio
- text: Every 12 Hours
- radio
- text: Once Daily
- radio
- text: QID-Four Times a Day
- radio
- text: TID-Three Times a Day Remarks
- textbox "Enter": test
- paragraph: Duration
- textbox
- combobox:
  - option "Day(s)"
  - option "Week(s)"
  - option "Month(s)"
  - option "Year(s)"
- radio
- text: 1 D
- radio
- text: 5 D
- radio
- text: 1 W
- radio
- text: 1 M
- radio
- text: 2 M
- button "Next"
- button "Previous"
- button "Close"
- text: Total Charge3.2 Patient payable3.2
```

# Test source

```ts
  286 |     await radiologyOrdersTabLocator.click();
  287 | 
  288 |     // Search for CT of larynx using the same flow as Lab Orders.
  289 |     const ctOfLarynxSearchInput = this.page.locator('input[placeholder="Search"]:visible').last();
  290 |     await expect(ctOfLarynxSearchInput).toBeVisible({ timeout: 15000 });
  291 |     await ctOfLarynxSearchInput.fill('CT of larynx');
  292 |     await ctOfLarynxSearchInput.press('Enter');
  293 | 
  294 |     const ctOfLarynxRadiologyResult = this.page.getByText('CT of larynx', { exact: true }).last();
  295 |     await expect(ctOfLarynxRadiologyResult).toBeVisible({ timeout: 30000 });
  296 |     await ctOfLarynxRadiologyResult.click();
  297 | 
  298 |     console.log('CT of larynx radiology order selected');
  299 | 
  300 |     // Open the facility list and choose El Nasr Spl.HospitalForChildren-UAT.
  301 |     const radiologyFacilitySearchInput = this.page.locator('.order-form-facility-input input');
  302 |     await expect(radiologyFacilitySearchInput).toBeVisible({ timeout: 15000 });
  303 |     await radiologyFacilitySearchInput.click();
  304 | 
  305 |     const radiologyFacilityList = this.page.locator('.order-facility-list');
  306 |     await expect(radiologyFacilityList).toBeVisible({ timeout: 15000 });
  307 | 
  308 |     // Select the facility by its exact visible name, regardless of its position.
  309 |     const elNasrRadiologyFacilityOption = radiologyFacilityList.getByText('El Nasr Spl.HospitalForChildren-UAT', { exact: true });
  310 |     await expect(elNasrRadiologyFacilityOption).toBeVisible({ timeout: 15000 });
  311 |     await expect(elNasrRadiologyFacilityOption).toHaveCount(1);
  312 |     await elNasrRadiologyFacilityOption.click();
  313 | 
  314 |     console.log('Radiology facility selected: El Nasr Spl.HospitalForChildren-UAT');
  315 | 
  316 |     // Confirm the radiology order using its accept icon.
  317 |     const ctOfLarynxRadiologyAcceptButton = this.page.locator('img[src="assets/new/accept.svg"]:visible').last();
  318 |     await expect(ctOfLarynxRadiologyAcceptButton).toBeVisible({ timeout: 15000 });
  319 |     await ctOfLarynxRadiologyAcceptButton.click();
  320 | 
  321 |     console.log('CT of larynx radiology order completed successfully');
  322 | 
  323 |     return this;
  324 |   }
  325 | 
  326 |   async selectCLOPAM2mgPrescriptionOrder() {
  327 |     // Open Prescription Orders in the current consultation screen.
  328 |     const clopamPrescriptionOrdersTabLocator = this.page
  329 |       .locator('div.consultation-note-icon')
  330 |       .filter({
  331 |         has: this.page.locator('span.long-name', {
  332 |           hasText: /^Prescription Orders$/
  333 |         })
  334 |       });
  335 | 
  336 |     await expect(clopamPrescriptionOrdersTabLocator).toBeVisible({ timeout: 15000 });
  337 |     await clopamPrescriptionOrdersTabLocator.click();
  338 | 
  339 |     // Search for the exact CLOPAM medication.
  340 |     const clopam2mgPrescriptionSearchInput = this.page.locator('#cns-pres-search');
  341 |     await expect(clopam2mgPrescriptionSearchInput).toBeVisible({ timeout: 15000 });
  342 |     await clopam2mgPrescriptionSearchInput.fill('CLOPAM');
  343 |     await clopam2mgPrescriptionSearchInput.press('Enter');
  344 | 
  345 |     const clopam2mgPrescriptionResult = this.page
  346 |       .locator('div.content.cursor-pointer')
  347 |       .filter({
  348 |         hasText: /^CLOPAM 2mg Box 30 Tablets \( CLONAZEPAM \)$/
  349 |       });
  350 |     await expect(clopam2mgPrescriptionResult).toHaveCount(1, { timeout: 30000 });
  351 |     await expect(clopam2mgPrescriptionResult).toBeVisible();
  352 |     await clopam2mgPrescriptionResult.click();
  353 | 
  354 |     console.log('CLOPAM 2mg prescription selected');
  355 | 
  356 |     // Select route: BY MOUTH.
  357 |     const clopam2mgByMouthOption = this.page
  358 |       .locator('.ui.checkbox')
  359 |       .filter({ has: this.page.locator('label.check-opt', { hasText: /^BY MOUTH$/ }) });
  360 |     await expect(clopam2mgByMouthOption).toBeVisible({ timeout: 15000 });
  361 |     await clopam2mgByMouthOption.locator('input[type="radio"]').check();
  362 | 
  363 |     // Select frequency: BID - Two Times a Day After Meals.
  364 |     const clopam2mgBIDFrequencyOption = this.page
  365 |       .locator('.ui.checkbox')
  366 |       .filter({
  367 |         has: this.page.locator('label.check-opt', {
  368 |           hasText: /^BID- Two Times a Day After Meals$/
  369 |         })
  370 |       });
  371 |     await expect(clopam2mgBIDFrequencyOption).toBeVisible({ timeout: 15000 });
  372 |     await clopam2mgBIDFrequencyOption.locator('input[type="radio"]').check();
  373 | 
  374 |     // Enter the prescription instruction.
  375 |     const clopam2mgInstructionInput = this.page.locator('input[placeholder="Enter"]:visible').last();
  376 |     await expect(clopam2mgInstructionInput).toBeVisible({ timeout: 15000 });
  377 |     await clopam2mgInstructionInput.fill('test');
  378 | 
  379 |     // Scroll the prescription form down to reveal the remaining medication details.
  380 |     await clopam2mgInstructionInput.scrollIntoViewIfNeeded();
  381 |     const clopam2mgDurationOption = this.page
  382 |       .locator('span.check')
  383 |       .filter({ hasText: /^1 W$/ });
  384 | 
  385 |     // Select duration: 1 W.
> 386 |     await expect(clopam2mgDurationOption).toBeVisible({ timeout: 15000 });
      |                                           ^ Error: expect(locator).toBeVisible() failed
  387 |     await clopam2mgDurationOption.locator('input[type="radio"]').check();
  388 | 
  389 |     // Save the CLOPAM prescription.
  390 |     const clopam2mgPrescriptionAcceptButton = this.page
  391 |       .locator('img[src="assets/new/accept.svg"]:visible')
  392 |       .last();
  393 |     await expect(clopam2mgPrescriptionAcceptButton).toBeVisible({ timeout: 15000 });
  394 |     await clopam2mgPrescriptionAcceptButton.click();
  395 | 
  396 |     console.log('CLOPAM 2mg prescription details saved successfully');
  397 | 
  398 |     return this;
  399 |   }
  400 | 
  401 |   async submitPredeterminationOrdersToPayer() {
  402 |     // Close the completed orders screen.
  403 |     const predeterminationOrdersCloseButton = this.page.getByRole('button', {
  404 |       name: 'Close',
  405 |       exact: true
  406 |     });
  407 |     await expect(predeterminationOrdersCloseButton).toBeVisible({ timeout: 15000 });
  408 |     await predeterminationOrdersCloseButton.click();
  409 | 
  410 |     console.log('Predetermination orders screen closed');
  411 | 
  412 |     // Submit the predetermination order to the payer.
  413 |     const submitPredeterminationToPayerButton = this.page.getByRole('button', {
  414 |       name: 'Submit',
  415 |       exact: true
  416 |     });
  417 |     await expect(submitPredeterminationToPayerButton).toBeVisible({ timeout: 15000 });
  418 |     await submitPredeterminationToPayerButton.click();
  419 | 
  420 |     console.log('Predetermination order submitted to payer');
  421 | 
  422 |     return this;
  423 |   }
  424 | 
  425 | }
  426 | 
```