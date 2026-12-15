import { browser } from '@wdio/globals';

let lastTestSession: string | undefined;

export const mochaHooks = {
    async beforeEach() {
        // The worker already starts with a fresh session. Reset before its next test.
        if (browser.sessionId === lastTestSession) {
            await browser.reloadSession();
        }
        lastTestSession = browser.sessionId;
    },
};
