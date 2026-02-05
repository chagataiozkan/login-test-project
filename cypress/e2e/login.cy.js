describe('Login', () => {
  it('should navigate to "success" page when form is submitted successfully', () => {
    cy.visit('http://localhost:5173/');
    cy.get('[data-cy="email-input"]').type("testexample@mail.com");
    cy.get('[data-cy="password-input"]').type("ABcd_1234*");
    cy.get('[data-cy="checkbox-input"]').check();
    cy.get('[data-cy="submit-button"]').click();
    cy.url().should("include", "/success");
    cy.get('[data-cy="success-msg"]').should("be.visible");
  })
  it('should disable the button and show an error when the email address is not supported', () => {
    cy.visit('http://localhost:5173/');
    cy.get('[data-cy="email-input"]').type("test");
    cy.get('[data-cy="password-input"]').type("ABcd_1234*");
    cy.get('[data-cy="checkbox-input"]').check();
    cy.get('[data-cy="submit-button"]').should("be.disabled");
    cy.get('[data-cy="error-message"]').should("have.length", 1);
    cy.contains("geçerli bir mail adresi").should("be.visible");
  })
    it('should disable the button and show 2 errors when both the email address and the password are not supported', () => {
    cy.visit('http://localhost:5173/');
    cy.get('[data-cy="email-input"]').type("test");
    cy.get('[data-cy="password-input"]').type("A");
    cy.get('[data-cy="checkbox-input"]').check();
    cy.get('[data-cy="submit-button"]').should("be.disabled");
    cy.get('[data-cy="error-message"]').should("have.length", 2);
    cy.contains("daha güçlü bir şifre").should("be.visible");
  })
  it('should disable the button when terms are not accepted', () => {
    cy.visit('http://localhost:5173/');
    cy.get('[data-cy="email-input"]').type("testexample@mail.com");
    cy.get('[data-cy="password-input"]').type("ABcd_1234*");
    cy.get('[data-cy="checkbox-input"]').should("not.be.checked");
    cy.get('[data-cy="submit-button"]').should("be.disabled");
  })
})