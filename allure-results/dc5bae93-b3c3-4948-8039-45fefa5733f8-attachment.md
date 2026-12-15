# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: normalcases\EligibiltyCheck\Eligibility.spec.ts >> eligible patient
- Location: src\tests\normalcases\EligibiltyCheck\Eligibility.spec.ts:7:5

# Error details

```
Error: ❌ Failure: Neither Payer, Student, nor Annual Check visit types were found.
```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e6]:
    - img [ref=e9] [cursor=pointer]
    - img [ref=e12] [cursor=pointer]
  - generic [ref=e14]:
    - generic [ref=e17]:
      - textbox "Search for patients by name/mobile number/ UHID/ Insurance ID" [ref=e20]
      - generic [ref=e21]:
        - generic [ref=e22]:
          - text: Language
          - generic [ref=e23] [cursor=pointer]: English
        - generic [ref=e25]:
          - text: Governance
          - generic [ref=e26] [cursor=pointer]: Port Said
        - generic [ref=e28]:
          - text: Facility
          - generic [ref=e29] [cursor=pointer]: El Arab Center - UAT
        - generic [ref=e31] [cursor=pointer]: TT
    - generic [ref=e37]:
      - generic [ref=e38]:
        - generic [ref=e39] [cursor=pointer]: Family Medicine
        - generic [ref=e42]:
          - textbox "Date" [ref=e44] [cursor=pointer]: Sun, 22 Nov
          - generic [ref=e47] [cursor=pointer]: Actions
          - generic [ref=e48] [cursor=pointer]
      - generic [ref=e50]:
        - generic [ref=e54]:
          - generic [ref=e55]:
            - generic [ref=e56]: Practitioner
            - generic [ref=e57] [cursor=pointer]:
              - generic [ref=e58]: DOCOPD
              - generic [ref=e59]: "45"
              - checkbox [ref=e63]
            - generic [ref=e64] [cursor=pointer]:
              - generic [ref=e65]: IPFORMS
              - generic [ref=e66]: "45"
              - checkbox [ref=e70]
            - generic [ref=e71] [cursor=pointer]:
              - generic [ref=e72]: akbar sherif
              - generic [ref=e73]: "45"
              - checkbox [ref=e77]
            - generic [ref=e78] [cursor=pointer]:
              - generic [ref=e79]: Doctor El Zohour Inpatient 01
              - generic [ref=e80]: "45"
              - checkbox [ref=e84]
            - generic [ref=e85] [cursor=pointer]:
              - generic [ref=e86]: Doctor Out El Arab Center
              - generic [ref=e87]: "45"
              - checkbox [ref=e91]
            - generic [ref=e92] [cursor=pointer]:
              - generic [ref=e93]: MOHAMED EMAD SAYED
              - generic [ref=e94]: "45"
              - checkbox [ref=e98]
            - generic [ref=e99] [cursor=pointer]:
              - generic [ref=e100]: Dr Rajeesh
              - generic [ref=e101]: "45"
              - checkbox [ref=e105]
            - generic [ref=e106] [cursor=pointer]:
              - generic [ref=e107]: Mahmoud Abozaid - A1
              - generic [ref=e108]: "45"
              - checkbox [ref=e112]
            - generic [ref=e113] [cursor=pointer]:
              - generic [ref=e114]: Mai Samir El-Meligy
              - generic [ref=e115]: "136"
              - checkbox [ref=e119]
            - generic [ref=e120] [cursor=pointer]:
              - generic [ref=e121]: Dr Shaimaa Madgy el Sayed
              - generic [ref=e122]: "2"
              - checkbox [ref=e126]
            - generic [ref=e127] [cursor=pointer]:
              - generic [ref=e128]: gu udqd vdpb prkdphg
              - generic [ref=e129]: "10"
              - checkbox [ref=e133]
            - generic [ref=e134] [cursor=pointer]:
              - generic [ref=e135]: Family Doctor
              - generic [ref=e136]: "44"
              - checkbox [checked] [ref=e140]
            - generic [ref=e141] [cursor=pointer]:
              - generic [ref=e142]: Dr Ali Mohamed Ali Mohamed ?sa
              - generic [ref=e143]: "18"
              - checkbox [ref=e147]
            - generic [ref=e148] [cursor=pointer]:
              - generic [ref=e149]: mahitab abdeldayem
              - generic [ref=e150]: "2"
              - checkbox [ref=e154]
            - generic [ref=e155] [cursor=pointer]:
              - generic [ref=e156]: norhan ezzat elsayed hussein
              - generic [ref=e157]: "2"
              - checkbox [ref=e161]
            - generic [ref=e162] [cursor=pointer]:
              - generic [ref=e163]: Dr. Mohamed Rohayem
              - generic [ref=e164]: "30"
              - checkbox [ref=e168]
            - generic [ref=e169] [cursor=pointer]:
              - generic [ref=e170]: Yasmine Mamdoud Mohamed
              - generic [ref=e171]: "45"
              - checkbox [ref=e175]
            - generic [ref=e176] [cursor=pointer]:
              - generic [ref=e177]: Mohamed Fathy Rohayem
              - generic [ref=e178]: "30"
              - checkbox [ref=e182]
            - generic [ref=e183] [cursor=pointer]:
              - generic [ref=e184]: test99
              - generic [ref=e185]: "2"
              - checkbox [ref=e189]
          - generic [ref=e190]:
            - generic [ref=e191]: Visit type
            - generic [ref=e192] [cursor=pointer]:
              - generic [ref=e195]: New
              - generic [ref=e196]: "1"
              - checkbox [ref=e200]
          - generic [ref=e201]:
            - generic [ref=e202]: Visit status
            - generic [ref=e203] [cursor=pointer]:
              - generic [ref=e206]: Yet to arrive
              - generic [ref=e207]: "1"
              - checkbox [ref=e211]
            - generic [ref=e212] [cursor=pointer]:
              - generic [ref=e215]: Checked in
              - generic [ref=e216]: "0"
              - checkbox [ref=e220]
            - generic [ref=e221] [cursor=pointer]:
              - generic [ref=e224]: Checked out
              - generic [ref=e225]: "0"
              - checkbox [ref=e229]
        - generic [ref=e234]:
          - generic [ref=e235]: Family Doctor
          - generic [ref=e241]:
            - generic [ref=e242]: 12 pm
            - generic [ref=e255] [cursor=pointer]:
              - generic [ref=e257]: روان رامى فرج السيد السيد الجباس
              - generic [ref=e258]: A100062088
            - generic [ref=e262]: 01 pm
            - generic [ref=e275]: 02 pm
            - generic [ref=e288]: 03 pm
            - generic [ref=e301]: 04 pm
            - generic [ref=e314]: 05 pm
            - generic [ref=e327]: 06 pm
            - generic [ref=e340]: 07 pm
            - generic [ref=e353]: 08 pm
            - generic [ref=e366]: 09 pm
            - generic [ref=e379]: 10 pm
            - generic [ref=e392]: 11 pm
    - generic [ref=e405]:
      - generic [ref=e406]:
        - paragraph [ref=e407]: Create consultation visit
        - generic [ref=e408] [cursor=pointer]
      - generic [ref=e409]:
        - generic [ref=e410]:
          - generic [ref=e411]:
            - generic [ref=e413]:
              - paragraph [ref=e414]: Patient
              - paragraph [ref=e415]: روان رامى فرج السيد السيد الجباس
            - generic [ref=e416] [cursor=pointer]
          - generic [ref=e419]:
            - paragraph [ref=e420]: Clinic
            - paragraph [ref=e421]: Family Medicine
          - generic [ref=e424]:
            - paragraph [ref=e425]: Practitioner
            - paragraph [ref=e426]: Family Doctor
            - paragraph [ref=e427]: 22 Nov 2026
          - generic [ref=e430]:
            - paragraph [ref=e431]: Consultation time
            - paragraph [ref=e432]: 12:30 pm
          - paragraph [ref=e436]: Visit details
        - generic [ref=e437]:
          - generic [ref=e438]:
            - paragraph [ref=e441]: Identify Patient
            - paragraph [ref=e444]: Practitioner
            - paragraph [ref=e447]: Visit Details
            - paragraph [ref=e450]: Eligibility
            - paragraph [ref=e453]: Billing
            - paragraph [ref=e456]: Payment
          - generic [ref=e460]:
            - generic [ref=e461]: Visit details
            - generic [ref=e463]:
              - generic [ref=e464]:
                - paragraph [ref=e465]: Referral visit
                - generic [ref=e466]:
                  - generic [ref=e467] [cursor=pointer]:
                    - radio "Yes" [ref=e468]
                    - generic [ref=e469]: "Yes"
                  - generic [ref=e470] [cursor=pointer]:
                    - radio "No" [checked] [ref=e471]
                    - generic [ref=e472]: "No"
              - paragraph [ref=e473]: Visit type
              - paragraph [ref=e474]: Service
              - textbox "Search" [ref=e478]
              - paragraph [ref=e479]: Billing category
              - generic [ref=e480]:
                - generic [ref=e481] [cursor=pointer]:
                  - radio "Cash" [ref=e482]
                  - generic [ref=e483]: Cash
                - generic [ref=e484] [cursor=pointer]:
                  - radio "Insurance" [checked] [ref=e485]
                  - generic [ref=e486]: Insurance
              - generic [ref=e487]:
                - generic [ref=e488]:
                  - paragraph [ref=e489]: Billing group
                  - textbox "Search" [ref=e493]: Insurance
                - generic [ref=e494]:
                  - paragraph [ref=e495]: Non Insurance Billing Group
                  - textbox "Search" [ref=e499]: Cash Patient
              - generic [ref=e501]:
                - paragraph [ref=e502]: Policy Group
                - generic [ref=e503]:
                  - generic [ref=e504]:
                    - generic [ref=e505]: Policy Details
                    - generic [ref=e506]: Policy No
                    - generic [ref=e507]: Start Date
                    - generic [ref=e508]: End Date
                    - generic [ref=e509]: Approved Amount
                  - generic [ref=e512] [cursor=pointer]:
                    - generic [ref=e513]:
                      - generic [ref=e514]: Ministry of Health, Ministry of Health and Population
                      - generic [ref=e515]: Universal Health Insurance
                    - generic [ref=e516]: 1757343224952-11
                    - generic [ref=e517]: 01 Aug 2019
                    - generic [ref=e518]: 31 Dec 2050
                    - generic [ref=e519]: "EGY: -"
                - generic [ref=e524]: Add Insurance
```

# Test source

```ts
  307 | 
  308 |         if (!match) continue;
  309 | 
  310 |         const cleanTimeStr = match[1]
  311 |           .toLowerCase()
  312 |           .replace(/\s+/g, ' ');
  313 | 
  314 |         const parsed = cleanTimeStr.match(
  315 |           /^(\d{1,2}):(\d{2})\s*(am|pm)$/i
  316 |         );
  317 | 
  318 |         if (!parsed) continue;
  319 | 
  320 |         let hours = Number(parsed[1]);
  321 |         const minutes = Number(parsed[2]);
  322 |         const meridiem = parsed[3].toLowerCase();
  323 | 
  324 |         if (hours === 12) hours = 0;
  325 |         if (meridiem === 'pm') hours += 12;
  326 | 
  327 |         const slotMinutes = hours * 60 + minutes;
  328 | 
  329 |         if (slotMinutes >= currentMinutes) {
  330 |           console.log(
  331 |             `🎯 Target Slot Identified: [${cleanTimeStr}]. Processing interaction...`
  332 |           );
  333 | 
  334 |           const parentSlotDiv = slotElement.locator('xpath=..');
  335 | 
  336 |           try {
  337 |             await parentSlotDiv.click({ timeout: 3000 });
  338 |           } catch {
  339 |             await parentSlotDiv.evaluate((el) => {
  340 |               (el as HTMLElement).click();
  341 |             });
  342 |           }
  343 | 
  344 |           console.log(
  345 |             `✅ Successfully selected slot: ${cleanTimeStr}`
  346 |           );
  347 | 
  348 |           slotSelected = true;
  349 |           break;
  350 |         }
  351 |       } catch (error) {
  352 |         console.log(
  353 |           '⚠️ Skipping element evaluation block due to:',
  354 |           error
  355 |         );
  356 |       }
  357 |     }
  358 | 
  359 |     if (!slotSelected) {
  360 |       throw new Error(
  361 |         "❌ Automation Error: No valid future 'free-slots' could be interacted with in the current view."
  362 |       );
  363 |     }
  364 | 
  365 |     return this;
  366 |   }
  367 | 
  368 |   async selectVisitType() {
  369 |     await this.visitTypeOHC.check();
  370 |     return this;
  371 |   }
  372 | 
  373 |   async selectVisitType2() {
  374 |     const visitTypes = [
  375 |       {
  376 |         name: 'PayerVisitType2',
  377 |         locator: this.payerVisitType2
  378 |       },
  379 |       {
  380 |         name: 'StudentVisitType',
  381 |         locator: this.studentVisitType
  382 |       },
  383 |       {
  384 |         name: 'AnnualCheckVisitType',
  385 |         locator: this.annualCheckVisitType
  386 |       }
  387 |     ];
  388 | 
  389 |     for (const visitType of visitTypes) {
  390 |       console.log(`🔍 Attempting ${visitType.name}...`);
  391 | 
  392 |       try {
  393 |         await visitType.locator.waitFor({
  394 |           state: 'visible',
  395 |           timeout: 3000
  396 |         });
  397 |         await visitType.locator.check();
  398 |         console.log(`✅ Selected ${visitType.name}`);
  399 |         return this;
  400 |       } catch {
  401 |         console.log(
  402 |           `⚠️ ${visitType.name} not found. Trying next...`
  403 |         );
  404 |       }
  405 |     }
  406 | 
> 407 |     throw new Error(
      |           ^ Error: ❌ Failure: Neither Payer, Student, nor Annual Check visit types were found.
  408 |       '❌ Failure: Neither Payer, Student, nor Annual Check visit types were found.'
  409 |     );
  410 |   }
  411 | 
  412 |   async createVisitWorkflow(patientName: string, fees: string) {
  413 |     await this.click(this.visitTypeOHC);
  414 |     await this.fill(this.patientSearchInput, patientName);
  415 |     await this.click(this.searchButton);
  416 |     await this.click(this.searchResult);
  417 |     await this.click(this.confirmAppointmentAndCreateVisit);
  418 |     await this.click(this.visitTypeHO);
  419 |     await this.click(this.continueAndCreatVisit);
  420 |     await this.click(this.paymentButton);
  421 |     await this.fill(this.cashField, fees);
  422 |     await expect(this.cashField).toHaveValue(fees);
  423 |     await this.cashField.press('Enter');
  424 |     await this.createVisitButton.waitFor({
  425 |       state: 'visible',
  426 |       timeout: 20000
  427 |     });
  428 |     await expect(this.createVisitButton).toBeEnabled();
  429 |     await this.createVisitButton.click();
  430 |     await this.click(this.doneButton);
  431 |     return this;
  432 |   }
  433 | 
  434 |   async cancelAppointment() {
  435 |     console.log('🏥 Step 1: Opening Clinic list...');
  436 |     await this.click(this.clinicButton, 10000);
  437 | 
  438 |     console.log('🏥 Step 2: Selecting the specific Clinic...');
  439 |     await this.click(this.clinicSelection, 10000);
  440 | 
  441 |     console.log('👨‍⚕️ Step 3: Selecting Practitioner (GENB6)...');
  442 |     await this.click(this.practitionerSelection, 10000);
  443 | 
  444 |     console.log('🔍 Step 4: Clicking on the appointment slot to preview...');
  445 |     await this.previewAppointment.waitFor({
  446 |       state: 'attached',
  447 |       timeout: 10000
  448 |     });
  449 |     await this.previewAppointment.evaluate((element) => {
  450 |       (element as HTMLElement).scrollIntoView({
  451 |         block: 'center',
  452 |         inline: 'nearest'
  453 |       });
  454 |       (element as HTMLElement).click();
  455 |     });
  456 | 
  457 |     console.log("🚫 Step 5: Clicking on 'Cancel' option...");
  458 |     await this.click(this.cancelAppointmentButton, 10000);
  459 | 
  460 |     console.log("📝 Step 6: Selecting reason: 'Mistake in entry'...");
  461 |     await this.click(this.appointmentCancelReason, 10000);
  462 | 
  463 |     console.log("📤 Step 7: Clicking 'Continue' to finalize cancellation...");
  464 |     await this.click(this.continueAppointmentCancellation, 10000);
  465 | 
  466 |     console.log('✅ Success: Appointment has been canceled and cleaned up.');
  467 |     return this;
  468 |   }
  469 |   async cancelBookedVisit() {
  470 |     console.log('🏥 Step 1: Opening Clinic list...');
  471 |     await this.click(this.clinicButton, 10000);
  472 | 
  473 |     console.log('🏥 Step 2: Selecting the specific Clinic...');
  474 |     await this.click(this.clinicSelection, 10000);
  475 | 
  476 |     console.log('👨‍⚕️ Step 3: Selecting Practitioner (GENB6)...');
  477 |     await this.click(this.practitionerSelection, 10000);
  478 | 
  479 |     console.log('🔍 Step 4: Clicking on the appointment slot to preview...');
  480 |     await this.previewAppointment.waitFor({
  481 |       state: 'attached',
  482 |       timeout: 10000
  483 |     });
  484 |     await this.previewAppointment.evaluate((element) => {
  485 |       (element as HTMLElement).scrollIntoView({
  486 |         block: 'center',
  487 |         inline: 'nearest'
  488 |       });
  489 |       (element as HTMLElement).click();
  490 |     });
  491 | 
  492 |     console.log("🚫 Step 5: Clicking on 'Cancel Visit' option...");
  493 |     await this.cancelVisitPatient.waitFor({
  494 |       state: 'attached',
  495 |       timeout: 10000
  496 |     });
  497 |     await this.cancelVisitPatient.evaluate((element) => {
  498 |       (element as HTMLElement).scrollIntoView({
  499 |         block: 'center',
  500 |         inline: 'nearest'
  501 |       });
  502 |       (element as HTMLElement).click();
  503 |     });
  504 | 
  505 |     console.log("📝 Step 6: Selecting reason: 'Wrong Entry'...");
  506 |     await this.wrongEntryRadio.waitFor({
  507 |       state: 'attached',
```