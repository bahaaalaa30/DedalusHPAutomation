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

Locator: locator('#user-id')
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('#user-id') with timeout 15000ms
  - waiting for locator('#user-id')

```

# Test source

```ts
  1  | import { expect, Locator, Page } from '@playwright/test';
  2  | 
  3  | export class LoginPage {
  4  |   private readonly username: Locator;
  5  |   private readonly password: Locator;
  6  |   private readonly loginButton: Locator;
  7  |   private readonly inlineError: Locator;
  8  |   private readonly SelectFDRole: Locator;
  9  |   private readonly continueRoleButton: Locator;
  10 | 
  11 |   constructor(private readonly page: Page) {
  12 |     this.username = page.locator('#user-id');
  13 |     this.password = page.locator('#his-password');
  14 |     this.loginButton = page.locator("//div[@id='common-login']//button");
  15 |     this.inlineError = page.locator("//*[contains(text(), 'Unauthorized use of this system')]");
  16 |     this.SelectFDRole = page.locator('#role_fdesh');
  17 |     this.continueRoleButton = page.getByRole('button', {
  18 |       name: 'Continue',
  19 |       exact: true
  20 |     });
  21 |   }
  22 | 
  23 |   async enterUsername(user: string) {
> 24 |     await expect(this.username).toBeVisible({ timeout: 15000 });
     |                                 ^ Error: expect(locator).toBeVisible() failed
  25 |     await this.username.fill('');
  26 |     await this.username.pressSequentially(user, { delay: 20 });
  27 |     await this.username.dispatchEvent('input');
  28 |     await this.username.dispatchEvent('change');
  29 |     return this;
  30 |   }
  31 | 
  32 |   async enterPassword(pass: string) {
  33 |     await expect(this.password).toBeVisible({ timeout: 15000 });
  34 |     await this.password.fill('');
  35 |     await this.password.pressSequentially(pass, { delay: 20 });
  36 |     await this.password.dispatchEvent('input');
  37 |     await this.password.dispatchEvent('change');
  38 |     return this;
  39 |   }
  40 | 
  41 |   async clickLogin() {
  42 |     await this.loginButton.waitFor({ state: 'visible', timeout: 15000 });
  43 | 
  44 |     const usernameValue = await this.username.inputValue();
  45 |     const passwordLength = (await this.password.inputValue()).length;
  46 |     const disabled = await this.loginButton.isDisabled();
  47 | 
  48 |     console.log('[LOGIN] username:', usernameValue);
  49 |     console.log('[LOGIN] password length:', passwordLength);
  50 |     console.log('[LOGIN] button disabled:', disabled);
  51 |     console.log('[LOGIN] username outerHTML:', await this.username.evaluate(el => el.outerHTML));
  52 |     console.log('[LOGIN] password outerHTML:', await this.password.evaluate(el => el.outerHTML));
  53 |     console.log('[LOGIN] button outerHTML:', await this.loginButton.evaluate(el => el.outerHTML));
  54 | 
  55 |     if (disabled) {
  56 |       await this.password.press('Tab');
  57 |       await this.page.waitForTimeout(1000);
  58 | 
  59 |       console.log('[LOGIN] button disabled after blur:', await this.loginButton.isDisabled());
  60 |     }
  61 | 
  62 |     await expect(this.loginButton).toBeEnabled({ timeout: 15000 });
  63 |     await this.loginButton.click();
  64 |   }
  65 | 
  66 |   async login(user: string, pass: string) {
  67 |     await this.enterUsername(user);
  68 |     await this.enterPassword(pass);
  69 |     await this.clickLogin();
  70 |   }
  71 | 
  72 |   async getErrorMessage() {
  73 |     await this.inlineError.waitFor({ state: 'visible', timeout: 5000 });
  74 |     return (await this.inlineError.innerText()).trim();
  75 |   }
  76 | 
  77 |   async expectClinicalDiary() {
  78 |     await expect(this.page).toHaveURL(/clinicaldiary/, { timeout: 5000 });
  79 |   }
  80 |   async selectFDRole() {
  81 |     await this.SelectFDRole.waitFor({
  82 |       state: 'visible',
  83 |       timeout: 15000
  84 |     });
  85 |     await this.SelectFDRole.check();
  86 |     await expect(this.SelectFDRole).toBeChecked();
  87 |     return this;
  88 |   }
  89 |   async continueRole() {
  90 |     await expect(this.continueRoleButton).toBeEnabled({
  91 |       timeout: 10000
  92 |     });
  93 |     await this.continueRoleButton.click();
  94 |     return this;
  95 |   }
  96 | }
  97 | 
  98 | 
```