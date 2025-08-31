import { LoginPage } from "../../pages/login.page";
import { config } from "../../../utils/config";

describe("Login Tests @smoke", () => {
  it("Valid Login", () => {
    const loginPage = new LoginPage();
    loginPage.visit("/index.htm");
    loginPage.login(config.users.default.username, config.users.default.password);
    loginPage.isLoggedIn();
  });

  it("Invalid Login", () => {
    const loginPage = new LoginPage();
    loginPage.visit("/index.htm");
    loginPage.login("wrong", "wrong");
    cy.contains("Error").should("be.visible");
  });
});
