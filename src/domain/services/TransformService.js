class TransformServiceImpl {
    mergeByKey(data, config) {
        const map = new Map();

        for (const item of data) {
            const key = item[config.mergeKey];

            if (map.has(key)) {
                const existing = map.get(key);
                existing[config.mergeField] = [].concat(existing[config.mergeField], item[config.mergeField]);
            } else {
                map.set(key, { ...item });
            }
        }

        return [...map.values()];
    }

    expandArray(data, config) {
        const items = data[config.arrayField];
        if (!Array.isArray(items)) return [];

        return items.map(item => {
            const expanded = { ...item };
            for (const field of config.inheritFields) {
                if (field in data) {
                    expanded[field] = data[field];
                }
            }
            return expanded;
        });
    }

    filterAndSort(data, config) {
        return data
            .filter(item => this.#matchesFilter(item, config))
            .sort((a, b) => this.#compareItems(a, b, config.sortOrder))
            .map(item => item[config.outputField]);
    }

    #matchesFilter(item, config) {
        const age = Number(item.age);
        if (isNaN(age)) return false;
        if (config.minAge !== null && age < config.minAge) return false;
        if (config.maxAge !== null && age > config.maxAge) return false;
        if (config.excludeAges.includes(age)) return false;
        return true;
    }

    #compareItems(a, b, order) {
        const diff = Number(a.age) - Number(b.age);
        return order === 'desc' ? -diff : diff;
    }

    formatBulletList(names, config, validNames = new Set()) {
        return names.map(name => ({
            name,
            text: validNames.has(name)
                ? config.format(name)
                : `This is ${name}, It is NOT from question C output.`,
            isValid: validNames.has(name)
        }));
    }
}

export const TransformService = new TransformServiceImpl();
