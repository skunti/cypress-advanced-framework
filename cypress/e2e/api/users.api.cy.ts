describe("API Tests @api", () => {
  it("Fetch users", () => {
    cy.request("https://jsonplaceholder.typicode.com/users")
      .its("status")
      .should("eq", 200);
  });
});
