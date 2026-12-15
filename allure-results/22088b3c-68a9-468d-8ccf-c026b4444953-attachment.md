# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: normalcases\EligibiltyCheck\Eligibility.spec.ts >> eligible patient
- Location: src\tests\normalcases\EligibiltyCheck\Eligibility.spec.ts:7:5

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByText(' El Nasr Doctor ', { exact: true })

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
      |                   ^ Error: locator.click: Target page, context or browser has been closed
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