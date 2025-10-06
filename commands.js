/* MODIFIED BY Perplexity: Custom Cypress commands */
// Custom command to test accessibility
Cypress.Commands.add('checkA11y', () => {
  cy.get('h1').should('have.length', 1);
  cy.get('img').each(($img) => {
    cy.wrap($img).should('have.attr', 'alt');
  });
  cy.get('button, [role="button"]').each(($btn) => {
    cy.wrap($btn).should('be.visible');
    cy.wrap($btn).should('have.css', 'min-height').then((height) => {
      expect(parseInt(height)).to.be.at.least(44);
    });
  });
});

// Custom command to fill form
Cypress.Commands.add('fillAIForm', (name, email, age, goal) => {
  if (name) cy.get('#user-name').type(name);
  if (email) cy.get('#user-email').type(email);
  if (age) cy.get('#user-age').type(age.toString());
  if (goal) cy.get('#fitness-goal').select(goal);
});

// Custom command to wait for notification
Cypress.Commands.add('waitForNotification', (message, type = 'success') => {
  cy.get('.notification', { timeout: 10000 })
    .should('be.visible')
    .and('contain', message);
});
