# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: normalcases\EligibiltyCheck\Predetermination.spec.ts >> predetermination orders
- Location: src\tests\normalcases\EligibiltyCheck\Predetermination.spec.ts:5:5

# Error details

```
ReferenceError: Cannot access 'clopam2mgDurationOption' before initialization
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
          - generic [ref=e51]: سع
          - generic [ref=e52]:
            - paragraph [ref=e53]: سعيده عبدالقادر عبدالعاطى عثمان 69Y Female
            - paragraph [ref=e54]: A100046586
        - generic [ref=e57]:
          - generic [ref=e58] [cursor=pointer]
          - generic [ref=e60] [cursor=pointer]: New Documents
      - generic [ref=e63]:
        - generic [ref=e69]:
          - generic [ref=e70]:
            - text: Reports
            - img [ref=e72] [cursor=pointer]
          - generic [ref=e77]:
            - generic [ref=e78]: No Clinical reports
            - generic [ref=e79]: No clinical reports for this patient
          - generic [ref=e82]:
            - generic [ref=e83]:
              - generic [ref=e84] [cursor=pointer]
              - generic [ref=e86] [cursor=pointer]
            - generic [ref=e88] [cursor=pointer]: 10 ▾
        - generic [ref=e96]:
          - generic [ref=e97]:
            - text: Clinical Profile
            - img [ref=e99] [cursor=pointer]
          - generic [ref=e103]:
            - generic [ref=e104]: No Clinical records
            - generic [ref=e105]: No clinical records for this patient
        - generic [ref=e112]:
          - generic [ref=e113]:
            - text: Recent Order
            - img [ref=e115] [cursor=pointer]
          - generic [ref=e116]:
            - generic [ref=e117]:
              - generic [ref=e119]:
                - text: Placed
                - generic [ref=e120]: "0"
              - generic [ref=e123]:
                - text: Completed
                - generic [ref=e124]: "0"
              - generic [ref=e127]:
                - text: Pending
                - generic [ref=e128]: "0"
            - separator [ref=e130]
            - generic [ref=e131]: Recent Orders
            - generic [ref=e135]:
              - generic [ref=e136]: No orders
              - generic [ref=e137]: No orders for this patient
          - generic [ref=e140]:
            - generic [ref=e141]:
              - generic [ref=e142] [cursor=pointer]
              - generic [ref=e144] [cursor=pointer]
            - generic [ref=e146] [cursor=pointer]: 10 ▾
        - generic [ref=e154]:
          - generic [ref=e155]:
            - text: Medications
            - img [ref=e157] [cursor=pointer]
          - generic [ref=e158]:
            - generic [ref=e159]: Show discontinue drugs
            - generic [ref=e161] [cursor=pointer]
          - generic [ref=e167]:
            - generic [ref=e168]:
              - generic [ref=e169] [cursor=pointer]
              - generic [ref=e171] [cursor=pointer]:
                - generic [ref=e172]: "1"
                - generic [ref=e174]: "2"
                - generic [ref=e176]: "3"
                - generic [ref=e178]: "4"
                - text: ...
              - generic [ref=e180] [cursor=pointer]: NaN
              - generic [ref=e183] [cursor=pointer]
            - generic [ref=e185] [cursor=pointer]: 10 ▾
        - generic [ref=e193]:
          - generic [ref=e194]:
            - text: Visit Summary
            - img [ref=e196] [cursor=pointer]
          - generic [ref=e199]:
            - generic [ref=e200]:
              - generic [ref=e202]:
                - text: IP Visit
                - generic [ref=e203]: "0"
              - generic [ref=e206]:
                - text: OP Visit
                - generic [ref=e207]: "1"
              - generic [ref=e210]:
                - text: Emergency
                - generic [ref=e211]: "0"
            - generic [ref=e213]:
              - generic [ref=e214]: Previous visits
              - generic [ref=e215] [cursor=pointer]:
                - generic [ref=e216]: Nov 22 2026
                - generic [ref=e218]:
                  - generic [ref=e219]:
                    - paragraph [ref=e220]: Family Doctor
                    - paragraph [ref=e221]: Family Medicine Splty
                  - paragraph [ref=e222]:
                    - text: No reports available
                    - generic [ref=e223]: 06:59 pm
          - generic [ref=e226]:
            - generic [ref=e227]:
              - generic [ref=e228] [cursor=pointer]
              - generic [ref=e230] [cursor=pointer]: "1"
              - generic [ref=e233] [cursor=pointer]
            - generic [ref=e235] [cursor=pointer]: 10 ▾
        - generic [ref=e244]:
          - generic [ref=e246]: Growth Chart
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
          - img [ref=e247] [cursor=pointer]
        - generic [ref=e259]:
          - generic [ref=e260]:
            - text: Rad Reports
            - img [ref=e262] [cursor=pointer]
          - generic [ref=e267]:
            - generic [ref=e268]: No Clinical reports
            - generic [ref=e269]: No clinical reports for this patient
        - generic [ref=e276]:
          - generic [ref=e277]:
            - text: Lab Reports
            - img [ref=e279] [cursor=pointer]
          - generic [ref=e284]:
            - generic [ref=e285]: No Clinical reports
            - generic [ref=e286]: No clinical reports for this patient
        - generic [ref=e293]:
          - generic [ref=e294]:
            - text: Observations
            - generic [ref=e296]:
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - paragraph: Vitals
                  - generic:
                    - generic:
                      - paragraph: Student
            - img [ref=e299] [cursor=pointer]
          - generic [ref=e304]:
            - generic [ref=e305]: No observations
            - generic [ref=e306]: No visit record for this patient
            - generic [ref=e308]:
              - button "New" [ref=e311] [cursor=pointer]
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - paragraph: Vitals
                  - generic:
                    - generic:
                      - paragraph: Student
        - generic [ref=e318]:
          - generic [ref=e319]: Upload Document
          - generic [ref=e325]:
            - generic [ref=e326]: No Clinical reports
            - generic [ref=e327]: No clinical reports for this patient
    - generic:
      - generic:
        - generic:
          - generic:
            - paragraph: "2001014343740"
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
    - generic [ref=e333]:
      - generic [ref=e335]:
        - generic [ref=e336]: Physician order form UHI
        - generic [ref=e338] [cursor=pointer]
      - generic [ref=e340]:
        - generic [ref=e341]:
          - generic [ref=e342]:
            - generic [ref=e343] [cursor=pointer]: سعيده عبدالقادر عبدالعاطى عثمان
            - generic [ref=e344]: 69Y, Female, A100046586
          - generic [ref=e346] [cursor=pointer]
        - generic [ref=e348]:
          - generic [ref=e351]:
            - generic [ref=e357]:
              - generic [ref=e363]:
                - generic [ref=e364]: ICD11 Diagnosis
                - generic [ref=e366]: MG31.1 Acute headache, not elsewhere classifiedP(Primary, Actual, Certain, 4 Weeks)
              - generic [ref=e373]:
                - generic [ref=e374]: Lab Orders
                - generic [ref=e376]: CBC(No)
              - generic [ref=e383]:
                - generic [ref=e384]: Radiology Orders
                - generic [ref=e386]: CT of larynx(No)
              - generic [ref=e393]:
                - generic [ref=e394]: Prescription Orders
                - generic [ref=e396]:
                  - textbox "Enter Prescription Orders" [disabled] [ref=e397]
                  - paragraph
              - generic [ref=e403]:
                - generic [ref=e404]: Request to admission
                - generic [ref=e406]:
                  - textbox "Enter Request to admission" [disabled] [ref=e407]
                  - paragraph
              - generic [ref=e413]:
                - generic [ref=e414]: Referral for specialty
                - generic [ref=e416]:
                  - textbox "Enter Referral for specialty" [disabled] [ref=e417]
                  - paragraph
            - generic [ref=e419]:
              - button "< Previous" [disabled] [ref=e420]
              - button "Next" [disabled] [ref=e421]
              - button "Save as draft" [ref=e422] [cursor=pointer]
              - button "Submit" [ref=e423] [cursor=pointer]
          - generic [ref=e425]:
            - generic [ref=e426]:
              - generic [ref=e427] [cursor=pointer]:
                - generic [ref=e428]: ICD11 Diagnosis
                - generic [ref=e431]: Lab Orders
                - generic [ref=e434]: Radiology Orders
                - generic [ref=e437]: Prescription Orders
                - generic [ref=e440]: Request to admission
                - generic [ref=e443]: Referral for specialty
                - generic [ref=e446]: Preview
              - generic [ref=e455]:
                - generic [ref=e456]:
                  - generic [ref=e457]: Prescription Orders
                  - generic [ref=e459]:
                    - generic [ref=e460]:
                      - generic [ref=e461] [cursor=pointer]: Past
                      - generic [ref=e462] [cursor=pointer]: New
                    - textbox "search" [ref=e464]: CLOPAM
                    - generic [ref=e465]:
                      - generic [ref=e466] [cursor=pointer]: CLOPAM 2mg Box 30 Tablets ( CLONAZEPAM )
                      - generic [ref=e468] [cursor=pointer]: CLOPAM 2MG TABLET ( CLONAZEPAM )
                - generic [ref=e471]:
                  - generic [ref=e472]:
                    - text: CLOPAM 2mg Box 30 Tablets ( CLONAZEPAM )
                    - paragraph [ref=e474]:
                      - generic [ref=e475]: Charge 3.2
                      - generic [ref=e476]: Patient payable 3.2
                  - generic [ref=e485]:
                    - generic [ref=e491]:
                      - paragraph [ref=e492]: Refill Prescription
                      - generic [ref=e494] [cursor=pointer]
                    - generic [ref=e502]:
                      - generic [ref=e503]: Prescription Type
                      - generic [ref=e504]:
                        - generic [ref=e506]:
                          - radio [checked] [ref=e507]
                          - generic [ref=e508]: Quantity
                        - generic [ref=e510]:
                          - radio [ref=e511]
                          - generic [ref=e512]: Strength
                    - generic [ref=e518]:
                      - paragraph [ref=e519]:
                        - text: Prescription Dose
                        - superscript [ref=e520]: "*"
                      - generic [ref=e521] [cursor=pointer]:
                        - textbox [ref=e524]: "1"
                        - combobox [ref=e527]:
                          - option "BOX30"
                          - option "SACHET"
                          - option "Strip of 10"
                          - option "Tablet"
                          - option "Tablet(s)" [selected]
                    - generic [ref=e534]:
                      - generic [ref=e535]:
                        - text: Route
                        - superscript [ref=e536]: "*"
                      - generic [ref=e537]:
                        - generic [ref=e539]:
                          - radio [ref=e540]
                          - generic [ref=e541]: BUCCAL
                        - generic [ref=e543]:
                          - radio [ref=e544]
                          - generic [ref=e545]: OROPHARENGEAL
                        - generic [ref=e547]:
                          - radio [checked] [ref=e548]
                          - generic [ref=e549]: BY MOUTH
                        - generic [ref=e551]:
                          - radio [ref=e552]
                          - generic [ref=e553]: SUBLINGUAL
                    - generic [ref=e560]:
                      - generic [ref=e561]:
                        - text: Frequency
                        - superscript [ref=e562]: "*"
                      - generic [ref=e563]:
                        - generic [ref=e565]:
                          - radio [ref=e566]
                          - generic [ref=e567]: BID-Two Times a Day
                        - generic [ref=e569]:
                          - radio [ref=e570]
                          - generic [ref=e571]: Continous 24 hours
                        - generic [ref=e573]:
                          - radio [ref=e574]
                          - generic [ref=e575]: Every 24 Hours
                        - generic [ref=e577]:
                          - radio [ref=e578]
                          - generic [ref=e579]: Once Daily Early Morning
                        - generic [ref=e581]:
                          - radio [ref=e582]
                          - generic [ref=e583]: PRN Frequency
                        - generic [ref=e585]:
                          - radio [ref=e586]
                          - generic [ref=e587]: STAT
                        - generic [ref=e589]:
                          - radio [checked] [ref=e590]
                          - generic [ref=e591]: BID- Two Times a Day After Meals
                        - generic [ref=e593]:
                          - radio [ref=e594]
                          - generic [ref=e595]: Every One Week
                        - generic [ref=e597]:
                          - radio [ref=e598]
                          - generic [ref=e599]: Every 12 Hours
                        - generic [ref=e601]:
                          - radio [ref=e602]
                          - generic [ref=e603]: Once Daily
                        - generic [ref=e605]:
                          - radio [ref=e606]
                          - generic [ref=e607]: QID-Four Times a Day
                        - generic [ref=e609]:
                          - radio [ref=e610]
                          - generic [ref=e611]: TID-Three Times a Day
                    - generic [ref=e617]:
                      - generic [ref=e618]: Remarks
                      - textbox "Enter" [active] [ref=e620]: test
                    - generic [ref=e626]:
                      - paragraph [ref=e627]: Duration
                      - generic [ref=e628] [cursor=pointer]:
                        - textbox [ref=e631]
                        - combobox [ref=e634]:
                          - option "Day(s)"
                          - option "Week(s)"
                          - option "Month(s)"
                          - option "Year(s)"
                      - generic [ref=e635]:
                        - generic [ref=e636]:
                          - radio [ref=e637]
                          - text: 1 D
                        - generic [ref=e638]:
                          - radio [ref=e639]
                          - text: 5 D
                        - generic [ref=e640]:
                          - radio [ref=e641]
                          - text: 1 W
                        - generic [ref=e642]:
                          - radio [ref=e643]
                          - text: 1 M
                        - generic [ref=e644]:
                          - radio [ref=e645]
                          - text: 2 M
            - generic [ref=e646]:
              - button "Next" [ref=e647] [cursor=pointer]
              - button "Previous" [ref=e648] [cursor=pointer]
              - button "Close" [ref=e649] [cursor=pointer]
              - generic [ref=e650]:
                - generic [ref=e651]: Total
                - generic [ref=e652]: Charge3.2
                - generic [ref=e653]: Patient payable3.2
```

# Test source

```ts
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
> 380 |     await clopam2mgDurationOption.scrollIntoViewIfNeeded();
      |     ^ ReferenceError: Cannot access 'clopam2mgDurationOption' before initialization
  381 |     const clopam2mgDurationOption = this.page
  382 |       .locator('span.check')
  383 |       .filter({ hasText: /^1 W$/ });
  384 | 
  385 |     // Select duration: 1 W.
  386 |     await expect(clopam2mgDurationOption).toBeVisible({ timeout: 15000 });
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