# Mobile Appium QA Demo

A lightweight Android UI test automation framework built with Appium, WebdriverIO, TypeScript and Mocha.

The project includes six automated tests for Sauce Labs My Demo App 2.3.0, covering the product catalog, product details and color selection, shopping cart operations, quantity and price calculations, and required-field validation.

All six tests passed individually and in repeated full-suite runs on an Android 15 emulator.

## Prerequisites

- Windows with Node.js 24.16.0, npm 11.13.0, and JDK 21.
- Android Studio with SDK Platform-Tools, Command-line Tools, Platform 35, Build-Tools 35.0.1, Emulator, and an Android 15/API 35 Google APIs x86_64 system image. Create and boot a Pixel 7 AVD with its UI in English.
- Appium 3.9.1 and UiAutomator2 8.7.3. The commands below use a separate user-local Appium installation.
- The [official My Demo App 2.3.0 APK](https://github.com/saucelabs/my-demo-app-android/releases/download/2.3.0/mda-2.3.0-27.apk) at `apps/mda-2.3.0-27.apk`. Its SHA-256 is `bd3a3d6f2d50e076b2701ed2cc6a0ca82157b40a7033cf5be9f5d084b6591ec8`.

## Setup and execution

In PowerShell, set the paths for your JDK and Android SDK. Accept the SDK licenses through Android Studio's SDK Manager and boot the AVD before checking ADB.

```powershell
$env:JAVA_HOME = '<path to JDK 21>'
$env:ANDROID_HOME = '<path to Android SDK>'
$env:APPIUM_HOME = Join-Path $env:LOCALAPPDATA 'mobile-appium-qa-demo\appium-home'
$serverPrefix = Join-Path $env:LOCALAPPDATA 'mobile-appium-qa-demo\appium-server'
$env:Path = "$env:JAVA_HOME\bin;$env:ANDROID_HOME\platform-tools;$env:ANDROID_HOME\emulator;$env:ANDROID_HOME\cmdline-tools\latest\bin;$env:Path"
npm.cmd install --prefix $serverPrefix --save-exact --engine-strict appium@3.9.1
$env:Path = "$(Join-Path $serverPrefix 'node_modules\.bin');$env:Path"
appium.cmd driver install uiautomator2@8.7.3
appium.cmd driver doctor uiautomator2
emulator.exe -accel-check
adb.exe devices -l
Get-FileHash -Algorithm SHA256 -LiteralPath 'apps\mda-2.3.0-27.apk'
appium.cmd --address 127.0.0.1 --port 4723
```

Leave Appium running. In another PowerShell window, from the project directory, set the device serial reported by `adb devices -l` and run the suite.

```powershell
npm.cmd ci --engine-strict
npm.cmd run typecheck
$env:ANDROID_UDID = 'emulator-5554'
npm.cmd test
```

Run one case with `npm.cmd test -- --spec ./tests/specs/cart.spec.ts --mochaOpts.grep TC-004`. Set `ANDROID_APP_PATH` to use an APK at another absolute path or a path relative to the project root.

## Test design

The suite runs one device at a time against the external Appium server. A Mocha root hook starts a fresh Appium session for each test. UiAutomator2 clears app data at session startup, so cart and login state do not carry between cases. The configuration waits for MainActivity after the app's splash screen.

Page Objects use Android accessibility and resource IDs. Scoped XPath locators associate a product title with its card and a color swatch with its selection indicator. Specs contain the business assertions. The Spec reporter prints results to the terminal, while ignored `artifacts/logs/` and `artifacts/screenshots/` hold diagnostic logs and failure screenshots. TypeScript checks project code in strict mode with `skipLibCheck` for third-party declaration conflicts.

See [test scenarios](docs/test-scenarios.md) for case steps, priorities, and manual coverage.

## Known limitations and dependency security

The suite was validated on one English-language Android 15 emulator with My Demo App 2.3.0. Login coverage checks required fields. The demo app's expected behavior for arbitrary nonempty credentials remains unspecified.

The pinned development dependency tree contains unresolved transitive advisories. On 14 December 2026, `npm audit` reported 14 high and 12 moderate package findings. The current dependency ranges exclude patched major versions for several affected packages. A coordinated upgrade requires compatibility and device-suite validation.
