import { TransformResult } from '../../domain/entities/TransformResult.js';
import { FilterSortConfig } from '../../domain/value-objects/TransformConfig.js';
import { TransformService } from '../../domain/services/TransformService.js';

export class FilterSortUseCase {
    execute(data, rawConfig) {
        const config = new FilterSortConfig(rawConfig);
        const result = TransformService.filterAndSort(data, config);
        return new TransformResult(result, 'filterSort');
    }
}
