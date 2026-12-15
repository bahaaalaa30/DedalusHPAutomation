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
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Member is eligible for the selected coverage.', { exact: true }) with timeout 300000ms
  - waiting for getByText('Member is eligible for the selected coverage.', { exact: true })
  - Target page, context or browser has been closed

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
- text: TT
- img
- text: Family Medicine
- img
- textbox "Date": Mon, 23 Nov
- img
- text: Actions Practitioner DOCOPD 49
- checkbox
- text: IPFORMS 49
- checkbox
- text: akbar sherif 49
- checkbox
- text: Doctor El Zohour Inpatient 01 49
- checkbox
- text: Doctor Out El Arab Center 49
- checkbox
- text: MOHAMED EMAD SAYED 49
- checkbox
- text: Dr Rajeesh 49
- checkbox
- text: Mahmoud Abozaid - A1 49
- checkbox
- text: Mai Samir El-Meligy 147
- checkbox
- text: Dr Shaimaa Madgy el Sayed 6
- checkbox
- text: gu udqd vdpb prkdphg 14
- checkbox
- text: Family Doctor 48
- checkbox [checked]
- text: Dr Ali Mohamed Ali Mohamed ?sa 20
- checkbox
- text: Dr Alaa Suleiman Mustafa 28
- checkbox
- text: mahitab abdeldayem 6
- checkbox
- text: Dr. Mohamed Rohayem 34
- checkbox
- text: Yasmine Mamdoud Mohamed 49
- checkbox
- text: Mohamed Fathy Rohayem 34
- checkbox
- text: test99 2
- checkbox
- text: Visit type Annual Check-Up 1
- checkbox
- text: Visit status Yet to arrive 1
- checkbox
- text: Checked in 0
- checkbox
- text: Checked out 0
- checkbox
- text: Family Doctor 11 am ناصر محمد محمود محمد والى A100040880 12 pm 01 pm 02 pm 03 pm 04 pm 05 pm 06 pm 07 pm 08 pm 09 pm 10 pm 11 pm
- paragraph: Create consultation visit
- paragraph: Patient
- paragraph: ناصر محمد محمود محمد والى
- paragraph: Clinic
- paragraph: Family Medicine
- paragraph: Practitioner
- paragraph: Family Doctor
- paragraph: 23 Nov 2026
- paragraph: Consultation time
- paragraph: 11:30 am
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
- radio "Annual Check Up"
- text: Annual Check Up
- radio "Student Visit" [checked]
- text: Student Visit
- paragraph: Service
- textbox "Search": Family Medicine Service
- paragraph: Billing category
- radio "Cash"
- text: Cash
- radio "Insurance" [checked]
- text: Insurance
- paragraph: Billing group
- textbox "Search": Insurance
- paragraph: Non Insurance Billing Group
- textbox "Search": Cash Patient
- paragraph: Policy Group
- text: "Policy Details Policy No Start Date End Date Approved Amount Ministry of Health, Ministry of Health and Population Universal Health Insurance 1757343332238-18 01 Aug 2019 31 Dec 2050 EGY: -"
- img
- img
- text: Add Insurance
- button "Proceed with cash"
```

# Test source

```ts
  625 | 
  626 |   async selectPayerDoctor() {
  627 |     await this.click(this.PayerpractitionerSelection);
  628 |     return this;
  629 |   }
  630 | 
  631 |   async eligibilityCheck(patientPid: string) {
  632 |     await this.click(this.visitTypeHO);
  633 | 
  634 |     await this.fill(
  635 |       this.patientSearchInput,
  636 |       patientPid
  637 |     );
  638 | 
  639 |     await this.click(this.searchButton);
  640 | 
  641 |     await this.searchResult.waitFor({
  642 |       state: 'visible',
  643 |       timeout: 20000
  644 |     });
  645 | 
  646 |     const patientName = (
  647 |       await this.searchResult.locator('.col-3 p.no-margin').innerText()
  648 |     ).trim();
  649 |     const patientId = (
  650 |       await this.searchResult.locator('.col-2').nth(2).innerText()
  651 |     ).trim();
  652 | 
  653 |     if (!patientName || !patientId) {
  654 |       throw new Error(
  655 |         `Could not capture patient name and ID from Eligibility result for BMS: ${patientPid}`
  656 |       );
  657 |     }
  658 | 
  659 |     PatientBMS.setCapturedPatient({
  660 |       bms: patientPid,
  661 |       patientName,
  662 |       patientId
  663 |     });
  664 | 
  665 |     await this.click(this.searchResult);
  666 | 
  667 | 
  668 |     await expect(this.continueToVisit).toBeEnabled();
  669 |     await this.continueToVisit.click();
  670 |     await this.confirmAppointmentAndCreateVisit.waitFor({
  671 |       state: 'visible',
  672 |       timeout: 20000
  673 |     });
  674 | 
  675 |     await expect(
  676 |       this.confirmAppointmentAndCreateVisit
  677 |     ).toBeEnabled();
  678 | 
  679 |     await this.confirmAppointmentAndCreateVisit.click();
  680 | 
  681 |     return this;
  682 |   }
  683 | 
  684 |   async nonEligibilityCheck(patientPid: string) {
  685 |     await this.click(this.visitTypeHO);
  686 | 
  687 |     await this.fill(
  688 |       this.patientSearchInput,
  689 |       patientPid
  690 |     );
  691 | 
  692 |     await this.click(this.searchButton);
  693 | 
  694 |     await this.searchResult.waitFor({
  695 |       state: 'visible',
  696 |       timeout: 20000
  697 |     });
  698 | 
  699 |     await this.click(this.searchResult);
  700 | 
  701 |     await this.continueToVisit.waitFor({
  702 |       state: 'visible',
  703 |       timeout: 20000
  704 |     });
  705 | 
  706 |     await expect(this.continueToVisit).toBeEnabled();
  707 |     await this.continueToVisit.click();
  708 | 
  709 |     await this.confirmAppointmentAndCreateVisit.waitFor({
  710 |       state: 'visible',
  711 |       timeout: 20000
  712 |     });
  713 | 
  714 |     await expect(
  715 |       this.confirmAppointmentAndCreateVisit
  716 |     ).toBeEnabled();
  717 | 
  718 |     await this.confirmAppointmentAndCreateVisit.click();
  719 | 
  720 |     return this;
  721 |   }
  722 | 
  723 |   async sendRequestAndWaitForResponse() {
  724 |     await this.click(this.onlineEligibilityButton, 300000);
> 725 |     await expect(this.eligibilitySuccessMessage).toBeVisible({
      |                                                  ^ Error: expect(locator).toBeVisible() failed
  726 |       timeout: 300000
  727 |     });
  728 |     await this.click(this.proceedRegistrationButton, 300000);
  729 |     await this.click(this.createVisitButton, 30000);
  730 |     await this.click(this.doneButton, 30000);
  731 |   }
  732 | 
  733 |   async sendRequestAndWaitForResponseNoneligible(fees: string) {
  734 |     await this.click(this.onlineEligibilityButton, 30000);
  735 | 
  736 |     await expect(this.eligibilityFailureModal).toBeVisible({
  737 |       timeout: 300000
  738 |     });
  739 | 
  740 |     await this.click(this.eligibilityFailureProceedButton, 30000);
  741 |     await this.click(this.proceedWithCashButton, 30000);
  742 |     await this.click(this.createVisitButton, 30000);
  743 |     //await this.click(this.paymentButton);
  744 |     await this.fill(this.cashField, fees);
  745 |     await expect(this.cashField).toHaveValue(fees);
  746 |     await this.cashField.press('Enter')
  747 |     await this.click(this.createVisitButton, 30000);
  748 |     await this.click(this.doneButton, 30000);
  749 |   }
  750 | 
  751 |   async validateEligiblePatient(id: string) {
  752 |     await this.searchBMS(id);
  753 |     return this.selectPatientIDByBMS();
  754 |   }
  755 | 
  756 |   async verifyStatusIsApproved() {
  757 |     await expect(
  758 |       this.page
  759 |         .locator('.approvals-queue-status')
  760 |         .filter({ hasText: 'Approved' })
  761 |     ).toBeVisible({
  762 |       timeout: 30000
  763 |     });
  764 |   }
  765 | 
  766 |   async billPage(patientName: string) {
  767 |     await this.click(this.actionsButton, 10000);
  768 |     await this.click(this.manageBillButton, 10000);
  769 | 
  770 |     const searchpatientField = this.searchBillPatient;
  771 |     await searchpatientField.waitFor({ state: 'visible', timeout: 10000 });
  772 |     await searchpatientField.fill(patientName);
  773 |     await searchpatientField.click();
  774 | 
  775 |     await this.click(this.findBillButton, 10000);
  776 | 
  777 |     // Selenium waits 5 seconds for the patient list to load.
  778 |     await this.page.waitForTimeout(5000);
  779 | 
  780 |     await this.click(this.searchPatientList, 10000);
  781 |     await this.click(this.chooseVisitForBill, 10000);
  782 | 
  783 |     console.log(
  784 |       `✅ Successfully navigated to the bill details for patient: ${patientName}`
  785 |     );
  786 |     console.log('Navigating to the bill details page...');
  787 | 
  788 |     // Chrome print preview is a browser-internal page. Playwright's Page
  789 |     // events do not reliably expose it as a normal popup, so attach to the
  790 |     // Chromium browser context through CDP and wait for the print-preview
  791 |     // target before clicking its nested Shadow DOM button.
  792 |     const browser = this.page.context().browser();
  793 | 
  794 |     if (!browser) {
  795 |       throw new Error(
  796 |         'Chrome print preview automation requires a Chromium browser context.'
  797 |       );
  798 |     }
  799 | 
  800 |     const cdpSession = await this.page.context().newCDPSession(this.page);
  801 | 
  802 |     try {
  803 |       const targets = await cdpSession.send('Target.getTargets');
  804 |       const existingPrintPreview = targets.targetInfos.find(
  805 |         (target) =>
  806 |           target.type === 'page' &&
  807 |           target.url.startsWith('chrome://print/')
  808 |       );
  809 | 
  810 |       await this.click(this.printBillButton, 10000);
  811 | 
  812 |       const deadline = Date.now() + 15000;
  813 |       let printTarget;
  814 | 
  815 |       while (Date.now() < deadline) {
  816 |         const currentTargets = await cdpSession.send('Target.getTargets');
  817 |         printTarget = currentTargets.targetInfos.find(
  818 |           (target) =>
  819 |             target.type === 'page' &&
  820 |             target.url.startsWith('chrome://print/') &&
  821 |             target.targetId !== existingPrintPreview?.targetId
  822 |         );
  823 | 
  824 |         if (printTarget) break;
  825 |         await new Promise((resolve) => setTimeout(resolve, 250));
```