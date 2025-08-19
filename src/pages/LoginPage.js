import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage {
    constructor(page) {
        super(page);
        this.url = 'https://www.saucedemo.com/';
        
        // Locators
        this.usernameInput = '[data-test="username"]';
        this.passwordInput = '[data-test="password"]';
        this.loginButton = '[data-test="login-button"]';
    }

    async navigate() {
        await super.navigate(this.url);
    }

    async login(username, password) {
        await this.fillInput(this.usernameInput, username);
        await this.fillInput(this.passwordInput, password);
        await this.click(this.loginButton);
    }
}
