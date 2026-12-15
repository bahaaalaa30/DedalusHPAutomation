# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: normalcases\EligibiltyCheck\Eligibility.spec.ts >> eligible patient
- Location: src\tests\normalcases\EligibiltyCheck\Eligibility.spec.ts:7:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Member is eligible for the selected coverage.', { exact: true })
Expected: visible
Timeout: 300000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Member is eligible for the selected coverage.', { exact: true }) with timeout 300000ms
  - waiting for getByText('Member is eligible for the selected coverage.', { exact: true })

```

```yaml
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
- text: C
- img
- text: Family Medicine
- img
- textbox "Date": Tue, 13 Oct
- img
- text: Actions Practitioner DOCOPD 45
- checkbox
- text: IPFORMS 45
- checkbox
- text: akbar sherif 45
- checkbox
- text: Doctor El Zohour Inpatient 01 45
- checkbox
- text: Doctor Out El Arab Center 45
- checkbox
- text: MOHAMED EMAD SAYED 45
- checkbox
- text: Dr Rajeesh 45
- checkbox
- text: Mahmoud Abozaid - A1 45
- checkbox
- text: Mai Samir El-Meligy 136
- checkbox
- text: Dr Shaimaa Madgy el Sayed 2
- checkbox
- text: gu udqd vdpb prkdphg 10
- checkbox
- text: El Nasr Doctor 44
- checkbox [checked]
- text: Dr Ali Mohamed Ali Mohamed ?sa 18
- checkbox
- text: Dr Alaa Suleiman Mustafa 10
- checkbox
- text: mahitab abdeldayem 2
- checkbox
- text: norhan ezzat elsayed hussein 2
- checkbox
- text: Dr. Mohamed Rohayem 30
- checkbox
- text: Yasmine Mamdoud Mohamed 45
- checkbox
- text: Mohamed Fathy Rohayem 30
- checkbox
- text: test99 2
- checkbox
- text: Visit type New 6
- checkbox
- text: Annual Check-Up 4
- checkbox
- text: Student Check Up Visit 2
- checkbox
- text: Annual Check Up 1
- checkbox
- text: Visit status Yet to arrive 9
- checkbox
- text: Checked in 4
- checkbox
- text: Checked out 0
- checkbox
- text: El Nasr Doctor 07 am خالد محمد احمد محمد خليل A100057097 محمد كمال محمود على حسين A100069428 محمد السيد مصطفى محمد شرف A100051063 08 am ريم الحسين عبدالرحمن الحريرى A100056675 مريم سعد دانيال بطرس سعيد A100068674 09 am 10 am امير محمد عبدالحميد محمد شعبان A100051477 ايه انور مصطفى عبدالسلام محمد جرجس سعد نصرى بشاى 11 am ايه انور مصطفى عبدالسلام محمد A100068453 مريم محمد جمال شحاته عبدالخالق A100063521 عادل وائل عادل احمد حمدى C100052495 رحاب نصر فاروق عبدالحفيظ A100065332 12 pm مازن محمد محمد محمد مصطفى حنيجل A100052173 01 pm 02 pm 03 pm 04 pm 05 pm 06 pm 07 pm 08 pm 09 pm 10 pm 11 pm
- paragraph: Create consultation visit
- paragraph: Patient
- paragraph: مازن محمد محمد محمد مصطفى حنيجل
- paragraph: Clinic
- paragraph: Family Medicine
- paragraph: Practitioner
- paragraph: El Nasr Doctor
- paragraph: 13 Oct 2026
- paragraph: Consultation time
- paragraph: 12:30 pm
- paragraph: Visit details
- paragraph: Family Medicine Service
- paragraph: Identify Patient
- paragraph: Practitioner
- paragraph: Visit Details
- paragraph: Eligibility
- paragraph: Billing
- paragraph: Payment
- text: Visit details
- paragraph: Referral visit
- radio "Yes"
- text: "Yes"
- radio "No" [checked]
- text: "No"
- paragraph: Visit type
- radio "Student Visit" [checked]
- text: Student Visit
- paragraph: Service
- textbox "Search": Family Medicine Service
- paragraph: Billing category
- radio "Cash"
- text: Cash
- radio "Insurance" [checked]
- text: Insurance
- radio "Credit"
- text: Credit
- paragraph: Billing group
- textbox "Search": Insurance
- paragraph: Non Insurance Billing Group
- textbox "Search": Cash Patient
- paragraph: Policy Group
- text: "Policy Details Policy No Start Date End Date Approved Amount Ministry of Health, Ministry of Health and Population Universal Health Insurance 1757343325453-07 01 Aug 2019 31 Dec 2050 EGY: -"
- img
- img
- text: Add Insurance
- button "Proceed with cash"
```

# Test source

```ts
  602 | 
  603 |   async exitPage() {
  604 |     await this.page.goBack();
  605 |   }
  606 | 
  607 |   async selectPayerFacility() {
  608 |     await this.page.locator('#facility-menu').click();
  609 |     await this.page
  610 |       .locator(
  611 |         "//div[contains(@class, 'facility-region-menu')]//div[normalize-space()='El Arab Center - UAT']"
  612 |       )
  613 |       .click();
  614 |     return this;
  615 |   }
  616 | 
  617 |   async selectPayerClinic() {
  618 |     await this.click(this.clinicButton);
  619 |     await this.click(
  620 |       this.page.locator("//*[@id='clinic-list']/div[2]/div[6]")
  621 |     );
  622 |     return this;
  623 |   }
  624 | 
  625 |   async selectPayerDoctor() {
  626 |     await this.click(this.PayerpractitionerSelection);
  627 |     return this;
  628 |   }
  629 | 
  630 |   async eligibilityCheck(patientPid: string) {
  631 |     await this.click(this.visitTypeHO);
  632 | 
  633 |     await this.fill(
  634 |       this.patientSearchInput,
  635 |       patientPid
  636 |     );
  637 | 
  638 |     await this.click(this.searchButton);
  639 | 
  640 |     await this.searchResult.waitFor({
  641 |       state: 'visible',
  642 |       timeout: 20000
  643 |     });
  644 | 
  645 |     await this.click(this.searchResult);
  646 | 
  647 |     await this.confirmAppointmentAndCreateVisit.waitFor({
  648 |       state: 'visible',
  649 |       timeout: 20000
  650 |     });
  651 | 
  652 |     await expect(
  653 |       this.confirmAppointmentAndCreateVisit
  654 |     ).toBeEnabled();
  655 | 
  656 |     await this.confirmAppointmentAndCreateVisit.click();
  657 | 
  658 |     return this;
  659 |   }
  660 | 
  661 |   async nonEligibilityCheck(patientPid: string) {
  662 |     await this.click(this.visitTypeHO);
  663 | 
  664 |     await this.fill(
  665 |       this.patientSearchInput,
  666 |       patientPid
  667 |     );
  668 | 
  669 |     await this.click(this.searchButton);
  670 | 
  671 |     await this.searchResult.waitFor({
  672 |       state: 'visible',
  673 |       timeout: 20000
  674 |     });
  675 | 
  676 |     await this.click(this.searchResult);
  677 | 
  678 |     await this.continueToVisit.waitFor({
  679 |       state: 'visible',
  680 |       timeout: 20000
  681 |     });
  682 | 
  683 |     await expect(this.continueToVisit).toBeEnabled();
  684 |     await this.continueToVisit.click();
  685 | 
  686 |     await this.confirmAppointmentAndCreateVisit.waitFor({
  687 |       state: 'visible',
  688 |       timeout: 20000
  689 |     });
  690 | 
  691 |     await expect(
  692 |       this.confirmAppointmentAndCreateVisit
  693 |     ).toBeEnabled();
  694 | 
  695 |     await this.confirmAppointmentAndCreateVisit.click();
  696 | 
  697 |     return this;
  698 |   }
  699 | 
  700 |   async sendRequestAndWaitForResponse() {
  701 |     await this.click(this.onlineEligibilityButton, 300000);
> 702 |     await expect(this.eligibilitySuccessMessage).toBeVisible({
      |                                                  ^ Error: expect(locator).toBeVisible() failed
  703 |       timeout: 300000
  704 |     });
  705 |     await this.click(this.proceedRegistrationButton, 300000);
  706 |     await this.click(this.createVisitButton, 30000);
  707 |     await this.click(this.doneButton, 30000);
  708 |   }
  709 | 
  710 |   async sendRequestAndWaitForResponseNoneligible(fees: string) {
  711 |     await this.click(this.onlineEligibilityButton, 30000);
  712 | 
  713 |     await expect(this.eligibilityFailureModal).toBeVisible({
  714 |       timeout: 300000
  715 |     });
  716 | 
  717 |     await this.click(this.eligibilityFailureProceedButton, 30000);
  718 |     await this.click(this.proceedWithCashButton, 30000); ///ok
  719 |     await this.click(this.createVisitButton, 30000);
  720 |     //await this.click(this.paymentButton);
  721 |     await this.fill(this.cashField, fees);
  722 |     await expect(this.cashField).toHaveValue(fees);
  723 |     await this.cashField.press('Enter')
  724 |     await this.click(this.createVisitButton, 30000);
  725 |     await this.click(this.doneButton, 30000);
  726 |   }
  727 | 
  728 |   async validateEligiblePatient(id: string) {
  729 |     await this.searchBMS(id);
  730 |     return this.selectPatientIDByBMS();
  731 |   }
  732 | 
  733 |   async verifyStatusIsApproved() {
  734 |     await expect(
  735 |       this.page
  736 |         .locator('.approvals-queue-status')
  737 |         .filter({ hasText: 'Approved' })
  738 |     ).toBeVisible({
  739 |       timeout: 30000
  740 |     });
  741 |   }
  742 | 
  743 |   async billPage(patientName: string) {
  744 |     await this.click(this.actionsButton, 10000);
  745 |     await this.click(this.manageBillButton, 10000);
  746 | 
  747 |     const searchpatientField = this.searchBillPatient;
  748 |     await searchpatientField.waitFor({ state: 'visible', timeout: 10000 });
  749 |     await searchpatientField.fill(patientName);
  750 |     await searchpatientField.click();
  751 | 
  752 |     await this.click(this.findBillButton, 10000);
  753 | 
  754 |     // Selenium waits 5 seconds for the patient list to load.
  755 |     await this.page.waitForTimeout(5000);
  756 | 
  757 |     await this.click(this.searchPatientList, 10000);
  758 |     await this.click(this.chooseVisitForBill, 10000);
  759 | 
  760 |     console.log(
  761 |       `✅ Successfully navigated to the bill details for patient: ${patientName}`
  762 |     );
  763 |     console.log('Navigating to the bill details page...');
  764 | 
  765 |     // Chrome print preview is a browser-internal page. Playwright's Page
  766 |     // events do not reliably expose it as a normal popup, so attach to the
  767 |     // Chromium browser context through CDP and wait for the print-preview
  768 |     // target before clicking its nested Shadow DOM button.
  769 |     const browser = this.page.context().browser();
  770 | 
  771 |     if (!browser) {
  772 |       throw new Error(
  773 |         'Chrome print preview automation requires a Chromium browser context.'
  774 |       );
  775 |     }
  776 | 
  777 |     const cdpSession = await this.page.context().newCDPSession(this.page);
  778 | 
  779 |     try {
  780 |       const targets = await cdpSession.send('Target.getTargets');
  781 |       const existingPrintPreview = targets.targetInfos.find(
  782 |         (target) =>
  783 |           target.type === 'page' &&
  784 |           target.url.startsWith('chrome://print/')
  785 |       );
  786 | 
  787 |       await this.click(this.printBillButton, 10000);
  788 | 
  789 |       const deadline = Date.now() + 15000;
  790 |       let printTarget;
  791 | 
  792 |       while (Date.now() < deadline) {
  793 |         const currentTargets = await cdpSession.send('Target.getTargets');
  794 |         printTarget = currentTargets.targetInfos.find(
  795 |           (target) =>
  796 |             target.type === 'page' &&
  797 |             target.url.startsWith('chrome://print/') &&
  798 |             target.targetId !== existingPrintPreview?.targetId
  799 |         );
  800 | 
  801 |         if (printTarget) break;
  802 |         await new Promise((resolve) => setTimeout(resolve, 250));
```