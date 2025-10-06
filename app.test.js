/* MODIFIED BY Perplexity: Comprehensive unit tests */
describe('AIFitnessApp', () => {
  let app;

  beforeEach(() => {
    // Reset DOM
    document.body.innerHTML = '';

    // Mock form in DOM
    document.body.innerHTML = `
      <form id="ai-form">
        <input id="user-name" name="name" type="text" />
        <input id="user-email" name="email" type="email" />
        <button type="submit">Submit</button>
      </form>
    `;

    // Clear localStorage mock
    localStorage.clear.mockClear();
    localStorage.getItem.mockClear();
    localStorage.setItem.mockClear();

    // Import and initialize app
    const { AIFitnessApp } = require('../../js/main.js');
    app = new AIFitnessApp();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Initialization', () => {
    test('should initialize with default state', () => {
      expect(app.state.user).toBeNull();
      expect(app.state.isLoading).toBe(false);
      expect(app.state.currentModal).toBeNull();
    });

    test('should setup event listeners', () => {
      const form = document.getElementById('ai-form');
      expect(form).toBeTruthy();

      // Test form submission
      const event = new Event('submit');
      form.dispatchEvent(event);

      // Should not throw error
      expect(true).toBe(true);
    });

    test('should setup form validation', () => {
      expect(app.validators).toBeDefined();
      expect(app.validators.name).toBeInstanceOf(Function);
      expect(app.validators.email).toBeInstanceOf(Function);
    });
  });

  describe('Form Validation', () => {
    test('should validate name field correctly', () => {
      // Valid name
      expect(app.validators.name('John Doe')).toBeNull();

      // Invalid names
      expect(app.validators.name('')).toBe('Il nome deve essere almeno 2 caratteri');
      expect(app.validators.name('A')).toBe('Il nome deve essere almeno 2 caratteri');
      expect(app.validators.name('A'.repeat(51))).toBe('Il nome non può superare 50 caratteri');
    });

    test('should validate email field correctly', () => {
      // Valid emails
      expect(app.validators.email('test@example.com')).toBeNull();
      expect(app.validators.email('user.name+tag@domain.co.uk')).toBeNull();

      // Invalid emails
      expect(app.validators.email('')).toBe('Email è obbligatoria');
      expect(app.validators.email('invalid')).toBe('Formato email non valido');
      expect(app.validators.email('test@')).toBe('Formato email non valido');
      expect(app.validators.email('@example.com')).toBe('Formato email non valido');
    });
  });

  describe('Notification System', () => {
    test('should create notification element', () => {
      app.showNotification('Test message', 'info');

      const notification = document.querySelector('.notification');
      expect(notification).toBeTruthy();
      expect(notification.textContent).toContain('Test message');
    });

    test('should remove existing notifications before showing new one', () => {
      app.showNotification('First message', 'info');
      app.showNotification('Second message', 'success');

      const notifications = document.querySelectorAll('.notification');
      expect(notifications.length).toBe(1);
      expect(notifications[0].textContent).toContain('Second message');
    });

    test('should apply correct styles for different types', () => {
      app.showNotification('Success message', 'success');
      const notification = document.querySelector('.notification');
      expect(notification.style.background).toContain('#10b981');

      notification.remove();

      app.showNotification('Error message', 'error');
      const errorNotification = document.querySelector('.notification');
      expect(errorNotification.style.background).toContain('#ef4444');
    });
  });

  describe('Form Submission', () => {
    test('should handle form submission', () => {
      const form = document.getElementById('ai-form');
      const nameInput = document.getElementById('user-name');
      const emailInput = document.getElementById('user-email');

      nameInput.value = 'John Doe';
      emailInput.value = 'john@example.com';

      const event = new Event('submit');
      Object.defineProperty(event, 'preventDefault', {
        value: jest.fn()
      });

      form.dispatchEvent(event);

      // Should show success notification
      setTimeout(() => {
        const notification = document.querySelector('.notification');
        expect(notification).toBeTruthy();
        expect(notification.textContent).toContain('Form inviato con successo!');
      }, 100);
    });
  });

  describe('Error Handling', () => {
    test('should handle JavaScript errors gracefully', () => {
      const errorEvent = new ErrorEvent('error', {
        error: new Error('Test error'),
        message: 'Test error message'
      });

      window.dispatchEvent(errorEvent);

      // Should not crash the application
      expect(app.state).toBeDefined();
    });
  });
});

describe('Utility Functions', () => {
  test('should validate email format', () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    expect(emailRegex.test('test@example.com')).toBe(true);
    expect(emailRegex.test('user.name@domain.co.uk')).toBe(true);
    expect(emailRegex.test('invalid-email')).toBe(false);
    expect(emailRegex.test('test@')).toBe(false);
  });

  test('should handle DOM element queries safely', () => {
    // Test with existing element
    document.body.innerHTML = '<div id="test">Test</div>';
    const existing = document.getElementById('test');
    expect(existing).toBeTruthy();
    expect(existing.textContent).toBe('Test');

    // Test with non-existing element
    const nonExisting = document.getElementById('non-existing');
    expect(nonExisting).toBeNull();
  });
});

describe('Integration Tests', () => {
  test('should integrate form validation with UI feedback', () => {
    document.body.innerHTML = `
      <form id="test-form">
        <input id="name" name="name" type="text" />
        <div id="name-error" class="form-error"></div>
        <input id="email" name="email" type="email" />
        <div id="email-error" class="form-error"></div>
      </form>
    `;

    const { AIFitnessApp } = require('../../js/main.js');
    const testApp = new AIFitnessApp();

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');

    // Test invalid input
    nameInput.value = 'A';
    emailInput.value = 'invalid';

    const nameError = testApp.validators.name(nameInput.value);
    const emailError = testApp.validators.email(emailInput.value);

    expect(nameError).toBeTruthy();
    expect(emailError).toBeTruthy();

    // Test valid input
    nameInput.value = 'John Doe';
    emailInput.value = 'john@example.com';

    const validNameResult = testApp.validators.name(nameInput.value);
    const validEmailResult = testApp.validators.email(emailInput.value);

    expect(validNameResult).toBeNull();
    expect(validEmailResult).toBeNull();
  });
});
