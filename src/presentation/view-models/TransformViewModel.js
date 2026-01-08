export class TransformViewModel {
    #lastResultC = [];

    get lastResultC() {
        return [...this.#lastResultC];
    }

    get validNamesFromC() {
        return new Set(this.#lastResultC);
    }

    setResultC(result) {
        this.#lastResultC = Array.isArray(result) ? [...result] : [];
    }

    hasResultC() {
        return this.#lastResultC.length > 0;
    }

    formatOutput(id, data) {
        if (typeof data === 'string') return data;

        if (id === 'a' && Array.isArray(data)) {
            return '[\n' + data.map(item => JSON.stringify(item)).join(',\n') + '\n]';
        }

        return JSON.stringify(data, null, 2);
    }

    formatBulletItem(item) {
        const cssClass = item.isValid ? 'text-light' : 'text-danger';
        return `<li class="list-group-item bg-transparent border-secondary ${cssClass}">${item.text}</li>`;
    }

    parseNamesInput(input) {
        return input.split(',').map(s => s.trim()).filter(Boolean);
    }
}
