/* MODIFIED BY Perplexity: Main JavaScript functionality */
class AIFitnessApp {
    constructor() {
        this.state = {
            user: null,
            isLoading: false,
            currentModal: null
        };
        this.init();
    }

    init() {
        console.log('AI Fitness Coach initialized');
        this.setupEventListeners();
        this.setupFormValidation();
    }

    setupEventListeners() {
        document.getElementById('ai-form')?.addEventListener('submit', (e) => this.handleFormSubmit(e));

        window.addEventListener('error', (e) => {
            console.error('JavaScript error caught:', e.error);
            this.showNotification('Si è verificato un errore. La pagina continua a funzionare.', 'error');
        });
    }

    setupFormValidation() {
        this.validators = {
            name: (value) => {
                if (!value || value.length < 2) return 'Il nome deve essere almeno 2 caratteri';
                if (value.length > 50) return 'Il nome non può superare 50 caratteri';
                return null;
            },
            email: (value) => {
                if (!value) return 'Email è obbligatoria';
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) return 'Formato email non valido';
                return null;
            }
        };
    }

    showNotification(message, type = 'info') {
        document.querySelectorAll('.notification').forEach(n => n.remove());

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed; top: 20px; right: 20px;
            padding: 1rem 1.5rem; border-radius: 8px;
            color: white; font-weight: 500; z-index: 1100;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#2563eb'};
        `;
        notification.innerHTML = `<span>${message}</span>`;

        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 5000);
    }

    handleFormSubmit(e) {
        e.preventDefault();
        this.showNotification('Form inviato con successo!', 'success');
    }
}

let app;
document.addEventListener('DOMContentLoaded', function() {
    app = new AIFitnessApp();
});

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AIFitnessApp };
}
