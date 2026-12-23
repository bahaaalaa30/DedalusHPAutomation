# Jenkins CI setup (Windows)

## Local Windows Jenkins prerequisites

This repository's Jenkinsfile uses `agent any` and Windows `bat` steps, so it can run on the built-in node of a Jenkins installation running directly on Windows.

Install and make available to the Windows account running the Jenkins agent/service:

- Node.js 20 or newer (npm is included with Node.js).
- Java 11 or newer (required by the Allure CLI used by `scripts/run-suite.js`).
- Git for Windows, available on PATH.
- Network access to GitHub and the application/API environments used by the tests, including the configured payer and HealthPlug endpoints.

The pipeline installs the Playwright Chromium browser using `npx playwright install chromium`. If the Jenkins service runs under a different Windows account from your interactive login, browser downloads and caches are account-specific. The pipeline installs Chromium in the service account's context.

After installing or changing PATH tools, restart the Jenkins Windows service so it receives the updated environment. Verify Node.js, npm, Java, and Git are available to that service account.

## Jenkins credentials

Create the following Jenkins credentials as **Secret text**. The credential IDs must match exactly:

| Credential ID | Environment variable | Purpose |
| --- | --- | --- |
| `dedalus-hp-app-token` | `HP_APP_TOKEN` | HealthPlug application token |
| `dedalus-api-authorization` | `API_AUTHORIZATION` | API Authorization header value |
| `dedalus-cmo-password` | `CMO_PASSWORD` | CMO login password |
| `dedalus-al-arab-doctor-password` | `AL_ARAB_DOCTOR_PASSWORD` | Al Arab practitioner password |

Do not commit real credentials or tokens to Git. The API app token is read from `HP_APP_TOKEN` and is no longer embedded in the source code. Rotate the previously hardcoded token because removing it from the current source does not remove it from Git history.

If the environment uses different endpoints or usernames, configure these as Jenkins environment variables (or update the non-secret defaults in `src/config/config.ts`):

- `BASE_URL`, `VISIT_BOOKING_URL`, `GP_URL`
- `PAYER_URL`, `PAYER_VISIT_BOOKING_URL`
- `API_BASE_URL`
- `CMO_USERNAME`, `AL_ARAB_DOCTOR_USER`

## Create the Jenkins job

1. Create a **Pipeline** job.
2. Select **Pipeline script from SCM**.
3. Select Git and enter this repository URL: `https://github.com/bahaaalaa30/DedalusHPAutomation.git`.
4. Set the branch specifier to `*/playwright-ts`.
5. Set the Script Path to `Jenkinsfile`.
6. Save and run **Build with Parameters**.

## Pipeline behavior

- Uses `npm ci` for reproducible dependency installation.
- Installs Chromium and runs the TypeScript check.
- Runs headless Playwright tests with one worker, preserving the suite's configured order.
- Supports `payer-integration`, `normal-cases`, or `all` through the `TEST_SUITE` parameter.
- Generates suite-specific Allure results/reports through the existing `scripts/run-suite.js` runner.
- Archives Allure, Playwright, and test-result artifacts even when a test stage fails.

The Jenkins job can only execute the tests successfully when the Windows agent has network access to the target test environment and the credentials above have been configured.
