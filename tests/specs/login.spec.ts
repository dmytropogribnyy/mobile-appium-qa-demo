import { expect } from '@wdio/globals';
import { login } from '../pages/login.page.ts';

describe('Login validation', () => {
    it('TC-005 requires both a username and a password', async () => {
        await login.open();
        await expect(login.heading).toHaveText('Login');
        await expect(login.username).toHaveText('');
        await expect(login.password).toHaveText('');

        await login.submit();
        await expect(login.usernameError).toHaveText('Username is required');

        await login.enterUsername('qa-validation@example.invalid');
        await login.submit();
        await expect(login.passwordError).toHaveText('Enter Password');
        await expect(login.heading).toHaveText('Login');
    });
});
