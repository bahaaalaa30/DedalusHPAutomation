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

Locator: locator('input[placeholder="Search"]:visible').last()
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('input[placeholder="Search"]:visible').last() with timeout 15000ms
  - waiting for locator('input[placeholder="Search"]:visible').last()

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
- textbox "search": ct of la
- text: Acniact Tube 15 Gm ( ADAPALENE+BENZOYL PEROXIDE ) - NO STOCK ACTIVORECT 400mg/100gm rectal oint. 30 Gm ( NITROGLYCERIN ) - NO STOCK ALFASPECT 500 mg Box 5 Tablets ( LEVOFLOXACIN ) - NO STOCK ALFASPECT 750 mg Strip 7 Tablets ( LEVOFLOXACIN ) - NO STOCK AMADOL 100MG/2ML SOLUTION FOR I.V INJECT ( TRAMADOL ) - NO STOCK AMINOVEN INFANT 10 % SOLUTION FOR INJECT ( METHIONINE+L-LYSINE+ARGININE+ALANINE ) - NO STOCK ANGIPROTECT 20mg Strip 10 Tablets ( NICORANDIL ) - NO STOCK ANGITECT 60mg Box 20 Tablets ( DILTIAZEM HYDROCHLORIDE ) - NO STOCK ANGITECT 60 MG TABLET ( DILTIAZEM HYDROCHLORIDE ) - NO STOCK ASPIRIN 100 mg PROTECT Strip 10 Tablets ( ACETYLSALICYLIC ACID ) - NO STOCK ASPROTECT 100mg Box 10 Strip ( ACETYLSALICYLIC ACID ) - NO STOCK ASPROTECT 100mg Box 30 Tablet ( ACETYLSALICYLIC ACID ) - NO STOCK ASPROTECT 100mg Box 3 Strip ( ACETYLSALICYLIC ACID ) - NO STOCK AVASTIN 400 MG/16ML SOLUTION FOR INJECT ( BEVACIZUMAB ) - NO STOCK AVIPECT Bottle 100 ml ( AMMONIUM CHLORIDE+PHENIRAMINE MALEATE ) - NO STOCK AZATRIBACT 200MG/5ML POWDER FOR ORAL SUS ( AZITHROMYCIN ) - NO STOCK AZATRIBACT 250mg Strip 6 Capsules ( AZITHROMYCIN ) - NO STOCK AZATRIBACT 500mg Strip 3 Capsules ( AZITHROMYCIN ) - NO STOCK Azitrustaject 500mg vial ( AZITHROMYCIN ) - NO STOCK BARACLUDE 0.5 mg FCT Strip 30 Tablet ( ENTECAVIR ) - NO STOCK BARACLUDE 1 mg FCT Strip 30 Tablet ( ENTECAVIR ) - NO STOCK Biocardis HCT Strip 7 Tablet ( HYDROCHLOROTHIAZIDE+TELMISARTAN ) - NO STOCK BIOCARDIS HCT Strip 7 Tablets ( HYDROCHLOROTHIAZIDE+TELMISARTAN ) - NO STOCK BIOKIREN HCT Box 7 Tablets ( ALISKIREN+HCLTHIAZIDE ) - NO STOCK BIOPROCT Tube 20 Gm ( HEMORROID FORMULA ) - NO STOCK BRADIPECT 5mg Strip 7 Tablets ( IVABRADINE ) - NO STOCK Bradipect 7.5 mg Strip 7 Tablets ( IVABRADINE ) - NO STOCK CARDIOSELECT 10mg Strip 10 Tablets ( BISOPROLOL FUMARATE ) - NO STOCK CODIOCT Bottle 90 ml ( CODEINE+PHENYLTOLAXMINE ) - NO STOCK CODIOCT CUM Bottle 90 ml ( COUGH FORMULA ) - NO STOCK COLDACT Box 16 Capsules ( FLU FORMULA ) - NO STOCK Confect Tube 20 Gm ( DIFLUCORTOLONE VALERATE+ ISOCONAZOLE NIT ) - NO STOCK Corcihepafect 400mg Pack 28 Tablets ( Sofosbuvir ) - NO STOCK DERMATECT Tube 20 Gm ( HYDROCORTISONE+CINCHOCAINE ) - NO STOCK DEXAGLOBE AMPOULE SUSPENSION FOR INJECT ( BETAMETHASONE DIPROPIONATE+BETAMETHASONE ) - NO STOCK DIASMECT 3gm Box 10 Sachet ( DIOCTAHEBRAL SMECTITE ) - NO STOCK DIASMECT Bottle 60 ml ( DIOCTAHEBRAL SMECTITE ) - NO STOCK DOBUJECT 250mg Ampoule 5 ml ( DOBUTAMINE ) - NO STOCK Dopaminect 0.5mg Strip 10 Tablets ( RASAGILINE ) - NO STOCK Dopaminect 1 mg Strip 10 Tablets ( RASAGILINE ) - NO STOCK Dostilact 0.5mg Pack 2 Tablets ( CABERGOLINE ) - NO STOCK Dostilact 0.5mg Pack 4 Tablets ( CABERGOLINE ) - NO STOCK DOXIPROCT plus Tube 30 Gm ( HEMORROID FORMULA ) - NO STOCK DOXIPROCT Tube 30 Gm ( CALCIUM DOBESILATE+LIDOCAINE HCL ) - NO STOCK Easyrect 100mg Strip 4 Tablets ( Avanafil ) - NO STOCK Eradict Bottle 120 ml ( SUCRALFATE ) - NO STOCK EXFORGE HCT 10/160/25 mg Box 14 Tablets ( AMLODIPINE+HCLTHIAZIDE+VALSARTAN FORMULA ) - NO STOCK EXFORGE HCT 5/160/12.5 mg Box 14 Tablets ( AMLODIPINE+HCLTHIAZIDE+VALSARTAN FORMULA ) - NO STOCK EXFORGE HCT FILM COATED TABLETS ( VALSARTAN+AMLODIPINE+HYDROCHLOROTHIAZIDE ) - NO STOCK
- button "Next"
- button "Previous"
- button "Close"
```

# Test source

```ts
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
  283 |       .filter({ has: this.page.locator('span.long-name', { hasText: /^Radiology Orders$/ }) });
  284 | 
  285 |     await expect(radiologyOrdersTabLocator).toBeVisible({ timeout: 15000 });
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
  340 |     const clopam2mgSearchInput = this.page.locator('input[placeholder="Search"]:visible').last();
> 341 |     await expect(clopam2mgSearchInput).toBeVisible({ timeout: 15000 });
      |                                        ^ Error: expect(locator).toBeVisible() failed
  342 |     await clopam2mgSearchInput.fill('CLOPAM 2mg Box 30 Tablets ( CLONAZEPAM )');
  343 |     await clopam2mgSearchInput.press('Enter');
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
  379 |     // Select duration: 1 W.
  380 |     const clopam2mgDurationOption = this.page
  381 |       .locator('span.check')
  382 |       .filter({ hasText: /^1 W$/ });
  383 |     await expect(clopam2mgDurationOption).toBeVisible({ timeout: 15000 });
  384 |     await clopam2mgDurationOption.locator('input[type="radio"]').check();
  385 | 
  386 |     // Save the CLOPAM prescription.
  387 |     const clopam2mgPrescriptionAcceptButton = this.page
  388 |       .locator('img[src="assets/new/accept.svg"]:visible')
  389 |       .last();
  390 |     await expect(clopam2mgPrescriptionAcceptButton).toBeVisible({ timeout: 15000 });
  391 |     await clopam2mgPrescriptionAcceptButton.click();
  392 | 
  393 |     console.log('CLOPAM 2mg prescription details saved successfully');
  394 | 
  395 |     return this;
  396 |   }
  397 | 
  398 |   async submitPredeterminationOrdersToPayer() {
  399 |     // Close the completed orders screen.
  400 |     const predeterminationOrdersCloseButton = this.page.getByRole('button', {
  401 |       name: 'Close',
  402 |       exact: true
  403 |     });
  404 |     await expect(predeterminationOrdersCloseButton).toBeVisible({ timeout: 15000 });
  405 |     await predeterminationOrdersCloseButton.click();
  406 | 
  407 |     console.log('Predetermination orders screen closed');
  408 | 
  409 |     // Submit the predetermination order to the payer.
  410 |     const submitPredeterminationToPayerButton = this.page.getByRole('button', {
  411 |       name: 'Submit',
  412 |       exact: true
  413 |     });
  414 |     await expect(submitPredeterminationToPayerButton).toBeVisible({ timeout: 15000 });
  415 |     await submitPredeterminationToPayerButton.click();
  416 | 
  417 |     console.log('Predetermination order submitted to payer');
  418 | 
  419 |     return this;
  420 |   }
  421 | 
  422 | }
  423 | 
```