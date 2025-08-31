import { BasePage } from "./base.page";

export class LoginPage extends BasePage {
  username = "input[name='username']";
  password = "input[name='password']";
  loginBtn = "input[value='Log In']";
  logoutLink = "a:contains('Log Out')";

  login(user: string, pass: string) {
    this.type(this.username, user);
    this.type(this.password, pass);
    this.click(this.loginBtn);
  }

  isLoggedIn() {
    this.assertVisible(this.logoutLink);
  }
}
