# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: normalcases\CMO\VisitBooking.spec.ts >> visit booking and visit creation
- Location: src\tests\normalcases\CMO\VisitBooking.spec.ts:4:5

# Error details

```
TimeoutError: locator.click: Timeout 20000ms exceeded.
Call log:
  - waiting for locator('#visit_N')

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
          - generic [ref=e29] [cursor=pointer]: El Nasr Spl.HospitalForChildren-UAT
        - generic [ref=e31] [cursor=pointer]: C
    - generic [ref=e37]:
      - generic [ref=e38]:
        - generic [ref=e39] [cursor=pointer]: General Surgery Clinic
        - generic [ref=e42]:
          - textbox "Date" [ref=e44] [cursor=pointer]: Sun, 11 Oct
          - generic [ref=e47] [cursor=pointer]: Actions
          - generic [ref=e48] [cursor=pointer]
      - generic [ref=e50]:
        - generic [ref=e54]:
          - generic [ref=e55]:
            - generic [ref=e56]: Practitioner
            - generic [ref=e57] [cursor=pointer]:
              - generic [ref=e58]: GENB6
              - generic [ref=e59]: "106"
              - checkbox [checked] [ref=e63]
            - generic [ref=e64] [cursor=pointer]:
              - generic [ref=e65]: AHMEDSHERIF
              - generic [ref=e66]: "74"
              - checkbox [ref=e70]
            - generic [ref=e71] [cursor=pointer]:
              - generic [ref=e72]: dkphg hoedgdub
              - generic [ref=e73]: "173"
              - checkbox [ref=e77]
            - generic [ref=e78] [cursor=pointer]:
              - generic [ref=e79]: DOCB666
              - generic [ref=e80]: "107"
              - checkbox [ref=e84]
            - generic [ref=e85] [cursor=pointer]:
              - generic [ref=e86]: Khaled Ali elZend
              - generic [ref=e87]: "173"
              - checkbox [ref=e91]
            - generic [ref=e92] [cursor=pointer]:
              - generic [ref=e93]: Pract for API Check
              - generic [ref=e94]: "107"
              - checkbox [ref=e98]
            - generic [ref=e99] [cursor=pointer]:
              - generic [ref=e100]: MARWA
              - generic [ref=e101]: "25"
              - checkbox [ref=e105]
            - generic [ref=e106] [cursor=pointer]:
              - generic [ref=e107]: El Nasr Doctor
              - generic [ref=e108]: "25"
              - checkbox [ref=e112]
          - generic [ref=e113]:
            - generic [ref=e114]: Visit type
            - generic [ref=e115] [cursor=pointer]:
              - generic [ref=e118]: New Visit
              - generic [ref=e119]: "1"
              - checkbox [ref=e123]
          - generic [ref=e124]:
            - generic [ref=e125]: Visit status
            - generic [ref=e126] [cursor=pointer]:
              - generic [ref=e129]: Yet to arrive
              - generic [ref=e130]: "1"
              - checkbox [ref=e134]
            - generic [ref=e135] [cursor=pointer]:
              - generic [ref=e138]: Checked in
              - generic [ref=e139]: "0"
              - checkbox [ref=e143]
            - generic [ref=e144] [cursor=pointer]:
              - generic [ref=e147]: Checked out
              - generic [ref=e148]: "0"
              - checkbox [ref=e152]
        - generic [ref=e157]:
          - generic [ref=e158]: GENB6
          - generic [ref=e164]:
            - generic [ref=e165]: 11 am
            - generic [ref=e196]: 12 pm
            - generic [ref=e227]: 01 pm
            - generic [ref=e258]: 02 pm
            - generic [ref=e289]: 03 pm
            - generic [ref=e320]: 04 pm
            - generic [ref=e351]: 05 pm
            - generic [ref=e382]: 06 pm
            - generic [ref=e413]: 07 pm
            - generic [ref=e444]: 08 pm
            - generic [ref=e475]:
              - generic [ref=e476]: 09 pm
              - generic [ref=e482] [cursor=pointer]:
                - generic [ref=e484]: Visit Cancellation For automation
                - generic [ref=e485]: B600007148
    - generic [ref=e516]:
      - generic [ref=e517]:
        - paragraph [ref=e518]: Create consultation visit
        - generic [ref=e519] [cursor=pointer]
      - generic [ref=e520]:
        - generic [ref=e521]:
          - generic [ref=e522]:
            - generic [ref=e524]:
              - paragraph [ref=e525]: Patient
              - paragraph [ref=e526]: Visit Cancellation For automation
            - generic [ref=e527] [cursor=pointer]
          - generic [ref=e530]:
            - paragraph [ref=e531]: Clinic
            - paragraph [ref=e532]: General Surgery Clinic
          - generic [ref=e535]:
            - paragraph [ref=e536]: Practitioner
            - paragraph [ref=e537]: GENB6
            - paragraph [ref=e538]: 11 Oct 2026
          - generic [ref=e541]:
            - paragraph [ref=e542]: Consultation time
            - paragraph [ref=e543]: 09:00 pm
          - generic [ref=e546]:
            - paragraph [ref=e547]: Visit details
            - paragraph [ref=e548]: General Practionner
        - generic [ref=e549]:
          - generic [ref=e550]:
            - paragraph [ref=e553]: Identify Patient
            - paragraph [ref=e556]: Practitioner
            - paragraph [ref=e559]: Visit Details
            - paragraph [ref=e562]: Billing
            - paragraph [ref=e565]: Payment
          - generic [ref=e569]:
            - generic [ref=e570]: Visit details
            - generic [ref=e572]:
              - generic [ref=e573]:
                - paragraph [ref=e574]: Referral visit
                - generic [ref=e575]:
                  - generic [ref=e576] [cursor=pointer]:
                    - radio "Yes" [ref=e577]
                    - generic [ref=e578]: "Yes"
                  - generic [ref=e579] [cursor=pointer]:
                    - radio "No" [checked] [ref=e580]
                    - generic [ref=e581]: "No"
              - paragraph [ref=e582]: Visit type
              - generic [ref=e586] [cursor=pointer]:
                - radio "Follow up" [ref=e587]
                - generic [ref=e588]: Follow up
              - paragraph [ref=e589]: Service
              - textbox "Search" [ref=e593]: General Practionner
              - paragraph [ref=e594]: Billing category
              - generic [ref=e595]:
                - generic [ref=e596] [cursor=pointer]:
                  - radio "Cash" [checked] [ref=e597]
                  - generic [ref=e598]: Cash
                - generic [ref=e599] [cursor=pointer]:
                  - radio "Insurance" [ref=e600]
                  - generic [ref=e601]: Insurance
                - generic [ref=e602] [cursor=pointer]:
                  - radio "Credit" [ref=e603]
                  - generic [ref=e604]: Credit
              - generic [ref=e606]:
                - paragraph [ref=e607]: Billing group
                - textbox "Search" [ref=e611]: Cash Patient
```

# Test source

```ts
  117 |     );
  118 |     this.cancelAppointmentButton = page.locator(
  119 |       "//div[normalize-space()='Cancel Appointment']"
  120 |     );
  121 |     this.wrongEntryRadio = page.locator(
  122 |       "//label[normalize-space()='Wrong Entry']"
  123 |     );
  124 |     this.continueAppointmentCancellation = page.locator(
  125 |       'body > app-root > app-crm > div > div > app-clinical-diary > app-cancel-appointment > div > div.ex-cancel-appointment > div > div.cancel-appt-footer.border-top > button'
  126 |     );
  127 |     this.continueVisitCancellation = page.locator(
  128 |       "//button[contains(@class, 'primary-button') and normalize-space()='Continue']"
  129 |     );
  130 |     this.languageMenu = page.locator('#language-menu');
  131 |     this.arabicLanguage = page.locator(
  132 |       'div.col-12.facility-menu-item'
  133 |     ).filter({ hasText: 'عربى' });
  134 |     this.onlineEligibilityButton = page.getByRole('button', {
  135 |       name: 'Online eligibility',
  136 |       exact: true
  137 |     });
  138 |     this.eligibilityFailureModal = page.locator(
  139 |       'app-alert-modal .alert-content'
  140 |     );
  141 |     this.eligibilityFailureProceedButton = page
  142 |       .locator('app-alert-modal .footer button')
  143 |       .last();
  144 |     this.proceedWithCashButton = page.getByRole('button', {
  145 |       name: 'Proceed with cash',
  146 |       exact: true
  147 |     });
  148 |     this.noResults = page.locator(
  149 |       "//div[contains(@class, 'title') and normalize-space()='لم يتم العثور على نتائج']"
  150 |     );
  151 |     this.globalSearch = page.locator(
  152 |       'body > app-root > app-crm > div > div > app-clinical-diary > app-crm-header > div > div > div.col-5.custom-head-col > input'
  153 |     );
  154 |     this.patientIdInput = page.locator(
  155 |       "input[placeholder='Enter Patient ID']"
  156 |     );
  157 |     this.findButton = page.locator("//button[text()='Find']");
  158 |     this.firstName = page.locator('#first_name');
  159 |     this.nationalId = page.locator(
  160 |       "input[placeholder*='National ID']"
  161 |     );
  162 |     this.male = page.locator("//label[contains(., 'Male')]");
  163 |     this.female = page.locator("//label[contains(.,'Female')]");
  164 |     this.eligibilitySuccessMessage = page.getByText(
  165 |       'Member is eligible for the selected coverage.',
  166 |       { exact: true }
  167 |     );
  168 |     this.proceedRegistrationButton = page.getByRole('button', {
  169 |       name: 'Continue',
  170 |       exact: true
  171 |     });
  172 |     this.patientList = page.locator(
  173 |       'body > app-root > app-crm > div > div > app-clinical-diary > div.find-patient.ng-tns-c29-4.ng-star-inserted > app-find-patient-detail > div > div > app-flash-card > div > div > div.front > div > div > div.find-patient-content > div.patients-list.border-left > div.list-content > div'
  174 |     );
  175 |     this.actionsButton = page.locator(
  176 |       'body > app-root > app-crm > div > div > app-clinical-diary > div > div.diary-header.border-bottom > div.diary-header-content > div > div.btn-actn.cursor-pointer'
  177 |     );
  178 |     this.manageBillButton = page.getByText('Manage Bills', {
  179 |       exact: true
  180 |     });
  181 |     this.searchBillPatient = page
  182 |       .locator(
  183 |         'body > app-root > app-crm > div > div > app-clinical-diary > app-ex-manage-bills input'
  184 |       )
  185 |       .first();
  186 |     this.findBillButton = page
  187 |       .locator(
  188 |         'body > app-root > app-crm > div > div > app-clinical-diary > app-ex-manage-bills span'
  189 |       )
  190 |       .first();
  191 |     this.searchPatientList = page
  192 |       .locator(
  193 |         'body > app-root > app-crm > div > div > app-clinical-diary > app-ex-manage-bills .patients-list .list-content > div'
  194 |       )
  195 |       .first();
  196 |     this.chooseVisitForBill = page.locator(
  197 |       'body > app-root > app-crm > div > div > app-clinical-diary > app-ex-manage-bills table tbody tr:nth-child(6) td:nth-child(2)'
  198 |     );
  199 |     this.printBillButton = page.locator(
  200 |       'body > app-root > app-crm > div > div > app-clinical-diary > app-ex-manage-bills table tbody tr:nth-child(2) td:nth-child(7) img:nth-child(2)'
  201 |     );
  202 |     this.printButton = page.locator('cr-button.action-button');
  203 |     this.closeButton = page.locator(
  204 |       'body > app-root > app-crm > div > div > app-clinical-diary > app-ex-manage-bills .book-appt-header > div'
  205 |     );
  206 |     this.paymentBillButton = page
  207 |       .locator(
  208 |         'body > app-root > app-crm > div > div > app-clinical-diary > app-ex-manage-bills .book-appt-footer button'
  209 |       )
  210 |       .last();
  211 |     this.payBillButton = page.locator(
  212 |       'body > app-root > app-crm > div > div > app-clinical-diary > app-ex-manage-bills table tbody tr:nth-child(1) td:nth-child(7) img:nth-child(1)'
  213 |     );
  214 |   }
  215 | 
  216 |   private async click(locator: Locator, timeout = 20000) {
> 217 |     await locator.click({ timeout });
      |                   ^ TimeoutError: locator.click: Timeout 20000ms exceeded.
  218 |   }
  219 | 
  220 |   private async fill(locator: Locator, value: string, timeout = 20000) {
  221 |     await locator.waitFor({ state: 'visible', timeout });
  222 |     await locator.fill(value);
  223 |   }
  224 | 
  225 |   async selectClinic() {
  226 |     await this.click(this.clinicButton);
  227 |     await this.click(this.clinicSelection);
  228 |     return this;
  229 |   }
  230 | 
  231 |   async selectPractitioner() {
  232 |     await this.click(this.practitionerSelection);
  233 |     return this;
  234 |   }
  235 | 
  236 |   async isNoResultsMessageDisplayed() {
  237 |     try {
  238 |       await this.noResults.waitFor({
  239 |         state: 'visible',
  240 |         timeout: 10000
  241 |       });
  242 |       return true;
  243 |     } catch {
  244 |       return false;
  245 |     }
  246 |   }
  247 | 
  248 |   async bookTimeSlot(timeText: string) {
  249 |     console.log(`⏰ Selecting time slot: ${timeText}`);
  250 | 
  251 |     const slot = this.page.locator(
  252 |       `//p[contains(text(),'${timeText}')]/parent::div`
  253 |     );
  254 | 
  255 |     await slot.waitFor({
  256 |       state: 'attached',
  257 |       timeout: 20000
  258 |     });
  259 | 
  260 |     await slot.evaluate((element) => {
  261 |       (element as HTMLElement).scrollIntoView({
  262 |         block: 'center',
  263 |         inline: 'nearest'
  264 |       });
  265 |     });
  266 | 
  267 |     await slot.evaluate((element) => {
  268 |       (element as HTMLElement).click();
  269 |     });
  270 | 
  271 |     return this;
  272 |   }
  273 | 
  274 |   async bookNextAvailableTimeSlot() {
  275 |     console.log(
  276 |       '🔄 [Smart Logic] Starting Robust Chronological Slot Selection with JS Fallback...'
  277 |     );
  278 | 
  279 |     const now = new Date();
  280 |     const currentMinutes =
  281 |       now.getHours() * 60 +
  282 |       now.getMinutes() +
  283 |       now.getSeconds() / 60;
  284 | 
  285 |     console.log('⏰ Current Machine Time:', now.toTimeString());
  286 | 
  287 |     const freeSlotTexts = this.page.locator(
  288 |       'div.free-slots p.no-margin'
  289 |     );
  290 | 
  291 |     await freeSlotTexts.first().waitFor({
  292 |       state: 'attached',
  293 |       timeout: 15000
  294 |     });
  295 | 
  296 |     const count = await freeSlotTexts.count();
  297 |     const timePattern = /(\d{1,2}:\d{2}\s*(am|pm))/i;
  298 |     let slotSelected = false;
  299 | 
  300 |     for (let i = 0; i < count; i++) {
  301 |       const slotElement = freeSlotTexts.nth(i);
  302 | 
  303 |       try {
  304 |         const fullText = (await slotElement.textContent() ?? '').trim();
  305 |         const match = fullText.match(timePattern);
  306 | 
  307 |         if (!match) continue;
  308 | 
  309 |         const cleanTimeStr = match[1]
  310 |           .toLowerCase()
  311 |           .replace(/\s+/g, ' ');
  312 | 
  313 |         const parsed = cleanTimeStr.match(
  314 |           /^(\d{1,2}):(\d{2})\s*(am|pm)$/i
  315 |         );
  316 | 
  317 |         if (!parsed) continue;
```