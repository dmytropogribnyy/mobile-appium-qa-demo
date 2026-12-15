import { $ } from '@wdio/globals';

const androidId = 'com.saucelabs.mydemoapp.android:id';

class LoginPage {
    get heading() {
        return $(`id=${androidId}/loginTV`);
    }

    get username() {
        return $(`id=${androidId}/nameET`);
    }

    get password() {
        return $(`id=${androidId}/passwordET`);
    }

    get usernameError() {
        return $(`id=${androidId}/nameErrorTV`);
    }

    get passwordError() {
        return $(`id=${androidId}/passwordErrorTV`);
    }

    async open() {
        await $('~View menu').click();
        await $('~Login Menu Item').click();
    }

    async enterUsername(value: string) {
        await this.username.setValue(value);
    }

    async submit() {
        await $('~Tap to login with given credentials').click();
    }
}

export const login = new LoginPage();
