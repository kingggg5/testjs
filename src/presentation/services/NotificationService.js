export class NotificationService {
    #toastElement;
    #bodyElement;
    #bootstrapToast;

    constructor() {
        this.#toastElement = document.getElementById('toast');
        this.#bodyElement = document.getElementById('toast-body');
    }

    #getToast() {
        if (!this.#bootstrapToast && window.bootstrap) {
            this.#bootstrapToast = bootstrap.Toast.getOrCreateInstance(this.#toastElement);
        }
        return this.#bootstrapToast;
    }

    success(message) {
        this.#show(message, 'success');
    }

    error(message) {
        this.#show(message, 'danger');
    }

    #show(message, type) {
        this.#toastElement.className = `toast text-bg-${type}`;
        this.#bodyElement.textContent = message;
        this.#getToast()?.show();
    }
}
