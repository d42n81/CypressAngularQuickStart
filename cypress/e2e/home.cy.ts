describe("exampleTest", () => {
  it("should visit the home page", () => {
    cy.visit("http://localhost:4200/");
    cy.contains("Welcome to the Angular Cypress Example!");
  });

  it("should have a working button", () => {
    cy.get("button").contains("Click Me").click();
    cy.get(".message").should("contain", "Button clicked!");
  });
});