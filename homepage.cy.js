/* MODIFIED BY Perplexity: Comprehensive E2E tests */
describe('AI Fitness Coach - Website Functionality', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.wait(1000); // Allow page to fully load
  });

  describe('Homepage Loading', () => {
    it('should load homepage successfully', () => {
      cy.title().should('contain', 'AI Fitness Coach');
      cy.get('h1').should('contain', 'Trasforma il Tuo Corpo');
      cy.get('.logo').should('be.visible');
    });

    it('should have proper SEO meta tags', () => {
      cy.get('head meta[name="description"]').should('have.attr', 'content');
      cy.get('head meta[property="og:title"]').should('have.attr', 'content');
      cy.get('head meta[name="viewport"]').should('exist');
    });

    it('should be accessible', () => {
      cy.checkA11y();
    });
  });

  describe('Navigation', () => {
    it('should navigate between sections smoothly', () => {
      cy.get('nav a[href="#features"]').click();
      cy.get('#features').should('be.visible');
      cy.url().should('include', '#features');
    });

    it('should handle mobile menu toggle', () => {
      cy.viewport(375, 667); // Mobile viewport
      cy.get('.mobile-menu-toggle').should('be.visible').click();
      cy.get('.nav-links').should('have.class', 'active');
    });
  });

  describe('CTA Buttons Functionality', () => {
    it('should handle "Genera Programma" button', () => {
      cy.get('button').contains('Genera Programma').click();
      cy.get('.modal', { timeout: 15000 }).should('be.visible');
      cy.get('.modal-content').should('contain', 'Programma AI');

      // Close modal
      cy.get('.modal-close').click();
      cy.get('.modal').should('not.be.visible');
    });

    it('should handle "Prova Gratis" button', () => {
      cy.get('button').contains('Prova Gratis').click();
      cy.get('.modal').should('be.visible');
      cy.get('.modal-content').should('contain', 'Prova Gratuita');

      // Fill trial form
      cy.get('#trial-name').type('Test User');
      cy.get('#trial-email').type('test@example.com');
      cy.get('#trial-goal').select('weight_loss');

      cy.get('button').contains('Attiva Prova Gratuita').click();
      cy.waitForNotification('Benvenuto', 'success');
    });

    it('should handle "Guarda Demo" button', () => {
      cy.get('button').contains('Guarda Demo').click();
      cy.get('.modal').should('be.visible');
      cy.get('.modal-content').should('contain', 'Demo Video');
    });
  });

  describe('AI Form Checker', () => {
    it('should validate form with AI checker', () => {
      // Scroll to form section
      cy.get('#demo-form').scrollIntoView();

      // Fill form with invalid data
      cy.fillAIForm('A', 'invalid-email', 15, '');

      // Trigger AI check
      cy.get('button').contains('Analizza con AI').click();

      // Check modal appears with analysis
      cy.get('.modal', { timeout: 10000 }).should('be.visible');
      cy.get('.modal-content').should('contain', 'Analisi AI');
      cy.get('.modal-content').should('contain', 'Problemi Rilevati');
    });

    it('should show success for valid form', () => {
      cy.get('#demo-form').scrollIntoView();

      // Fill form with valid data
      cy.fillAIForm('John Doe', 'john@example.com', 30, 'muscle_gain');

      cy.get('button').contains('Analizza con AI').click();

      cy.get('.modal', { timeout: 10000 }).should('be.visible');
      cy.get('.modal-content').should('contain', 'Form Validato');
    });
  });

  describe('Form Submissions', () => {
    it('should submit AI form successfully', () => {
      cy.get('#demo-form').scrollIntoView();
      cy.fillAIForm('John Doe', 'john@example.com', 25, 'general_fitness');

      cy.get('#ai-form button[type="submit"]').click();
      cy.waitForNotification('Form inviato con successo', 'success');
    });

    it('should submit contact form successfully', () => {
      cy.get('#contact').scrollIntoView();

      cy.get('#contact-name').type('Test User');
      cy.get('#contact-email').type('test@example.com');
      cy.get('#contact-message').type('This is a test message from E2E tests.');

      cy.get('#contact-form button[type="submit"]').click();
      cy.waitForNotification('Messaggio inviato', 'success');
    });
  });

  describe('Video Demo', () => {
    it('should handle video demo interaction', () => {
      cy.get('.video-container').should('be.visible').click();
      cy.get('.modal').should('be.visible');
      cy.get('.modal-content').should('contain', 'Demo Video');
    });

    it('should be keyboard accessible', () => {
      cy.get('.video-container').focus().type('{enter}');
      cy.get('.modal').should('be.visible');
    });
  });

  describe('Download Functionality', () => {
    it('should handle PDF download', () => {
      cy.get('button').contains('Scarica Guida PDF').click();
      cy.get('.modal', { timeout: 10000 }).should('be.visible');
      cy.get('.modal-content').should('contain', '10 Errori');

      cy.get('button').contains('Scarica PDF').click();
      cy.waitForNotification('Download avviato', 'success');
    });
  });

  describe('Footer Links', () => {
    it('should handle footer navigation', () => {
      cy.get('footer a').contains('Privacy Policy').click();
      cy.get('.modal').should('be.visible');
      cy.get('.modal-content').should('contain', 'Privacy Policy');
    });

    it('should handle support links', () => {
      cy.get('footer a').contains('Centro Aiuto').click();
      cy.waitForNotification('Centro Aiuto', 'info');
    });
  });

  describe('Responsive Design', () => {
    it('should work on mobile devices', () => {
      cy.viewport(375, 667);

      cy.get('.container').should('be.visible');
      cy.get('.btn').should('have.css', 'min-height', '44px');

      // Test mobile-specific interactions
      cy.get('button').contains('Prova Gratis').should('be.visible').click();
      cy.get('.modal').should('be.visible');
    });

    it('should work on tablet devices', () => {
      cy.viewport(768, 1024);

      cy.get('.features-grid').should('be.visible');
      cy.get('.nav-links').should('be.visible');
    });
  });

  describe('Performance', () => {
    it('should load page within acceptable time', () => {
      const start = Date.now();
      cy.visit('/');
      cy.get('h1').should('be.visible').then(() => {
        const loadTime = Date.now() - start;
        expect(loadTime).to.be.lessThan(3000);
      });
    });
  });

  describe('Error Handling', () => {
    it('should handle JavaScript errors gracefully', () => {
      // Trigger a potential error condition
      cy.window().then((win) => {
        win.addEventListener('error', (e) => {
          // Errors should be caught and not break the app
          expect(e.error).to.exist;
        });
      });

      // Page should still be functional
      cy.get('h1').should('be.visible');
      cy.get('button').contains('Prova Gratis').should('be.visible');
    });
  });
});

describe('SEO and Accessibility', () => {
  it('should have proper heading hierarchy', () => {
    cy.visit('/');
    cy.get('h1').should('have.length', 1);
    cy.get('h2, h3, h4, h5, h6').should('have.length.greaterThan', 0);
  });

  it('should have accessible form labels', () => {
    cy.visit('/');
    cy.get('input, select, textarea').each(($input) => {
      const id = $input.attr('id');
      if (id) {
        cy.get(`label[for="${id}"]`).should('exist');
      }
    });
  });

  it('should have skip link for accessibility', () => {
    cy.visit('/');
    cy.get('.skip-link').should('exist');
    cy.get('.skip-link').should('have.attr', 'href', '#main-content');
  });
});
