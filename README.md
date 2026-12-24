# Playwright Storage State Framework

This repository contains a TypeScript end-to-end testing framework built with
Playwright Test. It exercises the public Scripted QA practice site in Chromium,
Firefox, and WebKit. Authentication is performed once in a setup project; each
browser project then loads the saved Playwright storage state.

## Requirements

- Node.js LTS (Node.js 20 or newer is recommended)
- npm
- Network access to `https://www.scriptedqa.com/`

## Install

From the repository root, install the locked npm dependencies and browser
binaries:

```powershell
npm ci
npx playwright install
```

On GitHub Actions' Ubuntu runner, browser installation also installs required
operating-system packages:

```bash
npx playwright install --with-deps
```

## Run the tests

Run the complete suite across Chromium, Firefox, and WebKit with four workers:

```powershell
npx playwright test --workers=4
```

The worker count is also set to four in `playwright.config.ts`, so the option
can be omitted:

```powershell
npx playwright test
```

Run a single browser project or spec file:

```powershell
npx playwright test --project=chromium
npx playwright test tests/table.spec.ts
```

When selecting a browser project or a spec, Playwright automatically runs its
required authentication setup project first. Run in headed mode or open the
HTML report with:

```powershell
npx playwright test --headed
npx playwright show-report
```

The HTML report is written to `playwright-report/`. Playwright traces are
collected on the first retry.

## Authentication and storage state

Authentication is implemented in `tests/support/auth.setup.ts` and
`tests/support/base-test.ts`:

1. The `setup` project opens the configured base URL, signs in, and confirms
   the application navigated to `/home`.
2. Setup verifies that the application saved its `authToken` in local storage.
3. Setup writes the browser context state to
   `playwright/.auth/user.json`.
4. The Chromium, Firefox, and WebKit projects depend on `setup` and use this
   file as their `storageState`.
5. Each test receives an isolated browser context already authenticated; spec
   files do not sign in individually.

The setup runs once at the beginning of each Playwright invocation. It creates
or refreshes the state file automatically; no manual login or state-file
generation is required. The state file contains authentication data and is
excluded from Git by `.gitignore`. Do not commit or share it.

## Test organization

```text
tests/
  alerts-windows.spec.ts       # Opens a new browser tab
  dropdown.spec.ts             # Cascading dropdown selection
  mouse-actions.spec.ts        # Click, double-click, right-click, and hover
  table.spec.ts                # Team table and order search
  support/
    auth.setup.ts              # One-time sign-in and storage-state creation
    base-test.ts               # Login and shared navigation helpers
```

`playwright.config.ts` enables fully parallel tests, uses four workers, and
defines the setup dependency and the three browser projects. Local runs retry
once; CI runs retry twice to tolerate transient failures from the external
practice site.

## Configuration

The framework defaults to `https://www.scriptedqa.com/` and the practice site's
demo login. Override the URL or credentials through environment variables
without editing test files. In PowerShell:

```powershell
$env:SCRIPTEDQA_BASE_URL = "https://www.scriptedqa.com"
$env:SCRIPTEDQA_USERNAME = "<username>"
$env:SCRIPTEDQA_PASSWORD = "<password>"
npx playwright test --workers=4
```

For private credentials in GitHub Actions, store them as repository secrets and
pass them to the workflow as environment variables. Never commit credentials or
the generated storage-state file.

## GitHub Actions

`.github/workflows/playwright.yml` runs on pushes and pull requests targeting
`main` or `master`. It checks out the repository, sets up Node.js LTS, runs
`npm ci`, installs the Playwright browsers and system dependencies, and runs:

```bash
npx playwright test --workers=4
```

The workflow uses the same project dependency graph as local runs: Playwright
executes the `setup` project once, saves storage state on the runner, and then
runs the browser projects against that state. It uploads `playwright-report/`
as a workflow artifact for 30 days. The generated authentication state is
runner-local and is not uploaded.

## Optional VS Code Playwright MCP

The workspace MCP configuration is in `.vscode/mcp.json`. When enabled in
VS Code, it starts the Playwright MCP server using:

```text
npx -y @playwright/mcp@latest
```
