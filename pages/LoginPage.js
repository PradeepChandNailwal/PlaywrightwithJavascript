export class LoginPage {

    constructor(page) {  
        this.page = page;
    }

    getUserName() {
        return this.page.locator('input[name="username"]');
    }

    getPassword() {
        return this.page.locator('input[name="password"]');
    }

    getAdminRadioButton() {
        return this.page.locator('input[value="admin"]');
    }   

    getTermsCheckbox() {
        return this.page.locator('input[id="terms"]');
    }

    getSignInButton() {
        return this.page.locator('input[id="signInBtn"]');
    }

    async getLogin(username, password) {
        await this.page.locator('input[name="username"]').fill(username);
        await this.page.locator('input[name="password"]').fill(password);
        await this.page.locator('input[value="admin"]').check();
        await this.page.locator('input[id="terms"]').check();
        await this.page.locator('input[id="signInBtn"]').click();
    }
}
