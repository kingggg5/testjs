import { MergeByCodeUseCase } from '../../application/use-cases/MergeByCodeUseCase.js';
import { ExpandContactsUseCase } from '../../application/use-cases/ExpandContactsUseCase.js';
import { FilterSortUseCase } from '../../application/use-cases/FilterSortUseCase.js';
import { BulletListUseCase } from '../../application/use-cases/BulletListUseCase.js';

export class TransformController {
    #repository;
    #jsonParser;
    #viewModel;
    #notifier;
    #useCases;

    constructor({ repository, jsonParser, viewModel, notifier }) {
        this.#repository = repository;
        this.#jsonParser = jsonParser;
        this.#viewModel = viewModel;
        this.#notifier = notifier;
        this.#useCases = {
            a: new MergeByCodeUseCase(),
            b: new ExpandContactsUseCase(),
            c: new FilterSortUseCase()
        };
    }

    init() {
        document.addEventListener('click', e => this.#handleClick(e));
    }

    #handleClick(event) {
        const btn = event.target.closest('[data-action]');
        if (!btn) return;

        const { action, target } = btn.dataset;

        const handlers = {
            transform: () => this.#runTransform(target),
            sample: () => this.#loadSample(target),
            'use-c': () => this.#useCResult(),
            bullet: () => this.#runBulletList()
        };

        handlers[action]?.();
    }

    #loadSample(id) {
        const sample = this.#repository.getSample(id);
        if (!sample) return;

        const input = document.getElementById(`input-${id}`);
        input.value = this.#jsonParser.stringify(sample);
        this.#notifier.success('Sample loaded');
    }

    #runTransform(id) {
        const inputEl = document.getElementById(`input-${id}`);
        const outputEl = document.getElementById(`output-${id}`);

        if (!inputEl.value.trim()) {
            this.#loadSample(id);
        }

        try {
            const data = this.#jsonParser.parse(inputEl.value);
            const config = this.#getConfig(id);
            const result = this.#useCases[id].execute(data, config);

            if (id === 'c') {
                this.#viewModel.setResultC(result.data);
            }

            outputEl.textContent = this.#viewModel.formatOutput(id, result.data);
            outputEl.className = 'bg-black p-3 rounded text-light';
            this.#notifier.success('Done!');
        } catch (e) {
            outputEl.textContent = `Error: ${e.message}`;
            outputEl.className = 'bg-black p-3 rounded text-danger';
        }
    }

    #useCResult() {
        if (!this.#viewModel.hasResultC()) {
            return this.#notifier.error('Run C first');
        }

        const input = document.getElementById('input-d');
        input.value = this.#viewModel.lastResultC.join(', ');
    }

    #runBulletList() {
        const input = document.getElementById('input-d');
        const output = document.getElementById('output-d');
        const names = this.#viewModel.parseNamesInput(input.value);

        if (!names.length) {
            return this.#notifier.error('Enter names');
        }

        const config = this.#getConfig('d');
        const bulletUseCase = new BulletListUseCase();
        const result = bulletUseCase.execute(names, config, this.#viewModel.validNamesFromC);

        output.innerHTML = result.data.map(item => this.#viewModel.formatBulletItem(item)).join('');
        this.#notifier.success('Done!');
    }

    #getConfig(id) {
        const defaults = this.#repository.getDefaults(id);
        const config = { ...defaults };

        document.querySelectorAll(`#section-${id} [data-config]`).forEach(el => {
            config[el.dataset.config] = el.type === 'number' ? +el.value : el.value;
        });

        return config;
    }
}
