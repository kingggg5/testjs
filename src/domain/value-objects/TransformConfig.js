export class MergeConfig {
    constructor({ mergeKey = 'code', mergeField = 'tel' } = {}) {
        this.mergeKey = mergeKey;
        this.mergeField = mergeField;
        Object.freeze(this);
    }
}

export class ExpandConfig {
    constructor({ arrayField = 'contact', inheritFields = [] } = {}) {
        this.arrayField = arrayField;
        this.inheritFields = Array.isArray(inheritFields)
            ? inheritFields
            : inheritFields.split(',').map(f => f.trim()).filter(Boolean);
        Object.freeze(this);
    }
}

export class FilterSortConfig {
    constructor({
        minAge = null,
        maxAge = null,
        excludeAges = [],
        sortOrder = 'asc',
        outputField = 'name'
    } = {}) {
        this.minAge = minAge !== '' && minAge !== null ? Number(minAge) : null;
        this.maxAge = maxAge !== '' && maxAge !== null ? Number(maxAge) : null;
        this.excludeAges = this.#parseExcludeAges(excludeAges);
        this.sortOrder = sortOrder;
        this.outputField = outputField;
        Object.freeze(this);
    }

    #parseExcludeAges(ages) {
        if (Array.isArray(ages)) return ages.map(Number).filter(n => !isNaN(n));
        if (typeof ages === 'string') {
            return ages.split(',').map(a => Number(a.trim())).filter(n => !isNaN(n));
        }
        return [];
    }
}

export class BulletConfig {
    constructor({ template = 'This is {name}, It correctly outputs from question C.' } = {}) {
        this.template = template;
        Object.freeze(this);
    }

    format(name) {
        return this.template.replace(/{name}/g, name);
    }
}
