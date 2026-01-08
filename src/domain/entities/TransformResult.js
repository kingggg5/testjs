export class TransformResult {
    #data;
    #type;

    constructor(data, type) {
        this.#data = Object.freeze(Array.isArray(data) ? [...data] : { ...data });
        this.#type = type;
    }

    get data() {
        return this.#data;
    }

    get type() {
        return this.#type;
    }
}
