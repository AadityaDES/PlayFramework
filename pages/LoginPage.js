// pages/LoginPage.js  — VERSION 1 (basic)
class LoginPage {
  constructor(page) {
    this.page = page;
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
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

export default LoginPage;

