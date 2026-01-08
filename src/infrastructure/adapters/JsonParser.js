export class JsonParser {
    parse(str) {
        if (!str || typeof str !== 'string') {
            throw new Error('Invalid input: expected non-empty string');
        }

        const trimmed = str.trim();
        if (!trimmed) {
            throw new Error('Invalid input: empty string');
        }

        try {
            return JSON.parse(trimmed);
        } catch {
            return this.#parseLooseJson(trimmed);
        }
    }

    #parseLooseJson(str) {
        try {
            const normalized = str
                .replace(/(\w+)\s*:/g, '"$1":')
                .replace(/'/g, '"');
            return JSON.parse(normalized);
        } catch (e) {
            throw new Error(`Failed to parse JSON: ${e.message}`);
        }
    }

    stringify(data, pretty = true) {
        return JSON.stringify(data, null, pretty ? 2 : 0);
    }

    stringifyArray(data) {
        if (!Array.isArray(data)) {
            return this.stringify(data);
        }
        return '[\n' + data.map(item => JSON.stringify(item)).join(',\n') + '\n]';
    }
}
