export class BasePage {
  click(locator: string) {
    cy.get(locator).click();
  }

  type(locator: string, text: string) {
    cy.get(locator).clear().type(text);
  }

  getText(locator: string) {
    return cy.get(locator).invoke("text");
  }

  assertVisible(locator: string) {
    cy.get(locator).should("be.visible");
  }

  visit(path: string) {
    cy.visit(path);
  }
}
