const selectors = require('../object-repo/selectors.json').login;

class LoginPage {
  constructor(page) { this.page = page; }
  async goto() { await this.page.goto('https://www.saucedemo.com/'); }
  async login(username, password){
    await this.page.fill(selectors.username, username);
    await this.page.fill(selectors.password, password);
    await this.page.click(selectors.loginButton);
  }
  async getErrorMessage(){
    return await this.page.textContent(selectors.errorMsg);
  }
}
module.exports = LoginPage;
