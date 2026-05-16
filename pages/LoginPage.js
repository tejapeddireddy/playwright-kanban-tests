//xpath/css selectors
const { SELECTORS } = require('../constants/selectors.js');
//credentials and values
const { CONFIG } = require('../constants/config.js');

class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameInput = page.locator(SELECTORS.login.usernameInput);
        this.passwordInput = page.locator(SELECTORS.login.passwordInput);
        this.submitButton = page.locator(SELECTORS.login.submitButton);
    }
    async goto(){
        await this.page.goto('/');
    }
    async login(username, password){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.submitButton.click();
    }
    async loginAsAdmin(){
        await this.login(CONFIG.credentials.username, CONFIG.credentials.password);
    }
}

module.exports = { LoginPage };

