import {BasePage} from "./BasePage";

// pages/LoginPage.js  — VERSION 1 (basic)
export class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    // Locators live HERE, not in the test
    this.usernameInput = page.getByPlaceholder("Username");
    this.passwordInput = page.locator("#password");
    this.loginButton = page.getByRole("button", { name: "Login" });
  }

//1st way

// async open() {
//     await this.page.goto("https://www.saucedemo.com");

//2nd way
  async open(path='/') {                //here url in config.js file in the base url section
    await this.page.goto(path);
  }
    async login(username, password) {
    await this.fill(this.usernameInput, username); // reused, with wait built in
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }

}

export default LoginPage;

