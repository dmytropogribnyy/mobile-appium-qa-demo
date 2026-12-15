import { randomUUID } from 'node:crypto';
import { mkdir } from 'node:fs/promises';
import { statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { browser } from '@wdio/globals';

const root = fileURLToPath(new URL('.', import.meta.url));
const app = resolve(root, process.env.ANDROID_APP_PATH || 'apps/mda-2.3.0-27.apk');
const appPackage = 'com.saucelabs.mydemoapp.android';
const artifacts = join(root, 'artifacts');

// The launcher passes the same run ID to its worker process.
const inheritedRunId = process.env.ERSTE_QA_RUN_ID || '';
const runId = /^[a-f0-9-]{36}$/.test(inheritedRunId) ? inheritedRunId : randomUUID();
process.env.ERSTE_QA_RUN_ID = runId;

export const config: WebdriverIO.Config = {
    runner: 'local',
    protocol: 'http',
    hostname: '127.0.0.1',
    port: 4723,
    path: '/',
    specs: ['./tests/specs/**/*.spec.ts'],
    maxInstances: 1,
    capabilities: [{
        platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:udid': process.env.ANDROID_UDID || 'emulator-5554',
        'appium:app': app,
        // The APK launches SplashActivity and immediately shows MainActivity.
        'appium:appWaitActivity': `${appPackage}.view.activities.MainActivity`,
        'appium:noReset': false,
    }],
    framework: 'mocha',
    reporters: ['spec'],
    logLevel: 'info',
    outputDir: join(artifacts, 'logs', runId),
    waitforTimeout: 10_000,
    waitforInterval: 250,
    connectionRetryTimeout: 120_000,
    connectionRetryCount: 0,
    specFileRetries: 0,
    mochaOpts: {
        require: ['./tests/session.hooks.ts'],
        timeout: 90_000,
        retries: 0,
    },
    onPrepare() {
        if (!statSync(app, { throwIfNoEntry: false })?.isFile()) {
            throw new Error('APK file missing. Place mda-2.3.0-27.apk in apps/ or set ANDROID_APP_PATH.');
        }
    },
    async afterTest(_test, _context, { passed }) {
        if (passed) {
            return;
        }

        const directory = join(artifacts, 'screenshots');
        const timestamp = new Date().toISOString().replaceAll(':', '-');
        const filename = join(directory, `failure-${timestamp}-${randomUUID()}.png`);

        try {
            await mkdir(directory, { recursive: true });
            await browser.saveScreenshot(filename);
            console.info(`Failure screenshot saved to ${filename}`);
        } catch (error) {
            console.warn('Could not capture the failure screenshot.', error);
        }
    },
};
