import { IDataRepository } from '../../application/ports/IDataRepository.js';

const SAMPLES = Object.freeze({
    a: [
        { name: 'Alex', tel: '0991112222', code: 'xsf0001' },
        { name: 'Jane', tel: '0812221234', code: 'xsf0002' },
        { name: 'Alex', tel: '0832214433', code: 'xsf0001' },
        { name: 'Alex', tel: '0991113122', code: 'xsf0003' }
    ],
    b: {
        customer: 'Xsurface',
        contact: [{ name: 'Max' }, { name: 'Mike' }, { name: 'Adam' }],
        address: 'Sukhumvit 62'
    },
    c: [
        { name: 'A', age: '30' }, { name: 'B', age: '9' },
        { name: 'C', age: '20' }, { name: 'D', age: '18' },
        { name: 'E', age: '11' }, { name: 'F', age: '60' },
        { name: 'G', age: '27' }, { name: 'H', age: '90' },
        { name: 'I', age: '21' }, { name: 'J', age: '12' }
    ]
});

const DEFAULTS = Object.freeze({
    a: { mergeKey: 'code', mergeField: 'tel' },
    b: { arrayField: 'contact', inheritFields: 'customer, address' },
    c: { minAge: '', maxAge: 30, excludeAges: '11, 20', sortOrder: 'asc', outputField: 'name' },
    d: { template: 'This is {name}, It correctly outputs from question C.' }
});

export class SampleDataRepository extends IDataRepository {
    getSample(id) {
        const sample = SAMPLES[id];
        if (!sample) return null;
        return JSON.parse(JSON.stringify(sample));
    }

    getDefaults(id) {
        return DEFAULTS[id] ? { ...DEFAULTS[id] } : {};
    }
}
