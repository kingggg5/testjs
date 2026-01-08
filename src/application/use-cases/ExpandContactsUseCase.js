import { TransformResult } from '../../domain/entities/TransformResult.js';
import { ExpandConfig } from '../../domain/value-objects/TransformConfig.js';
import { TransformService } from '../../domain/services/TransformService.js';

export class ExpandContactsUseCase {
    execute(data, rawConfig) {
        const config = new ExpandConfig(rawConfig);
        const result = TransformService.expandArray(data, config);
        return new TransformResult(result, 'expand');
    }
}
