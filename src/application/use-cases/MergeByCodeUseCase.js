import { TransformResult } from '../../domain/entities/TransformResult.js';
import { MergeConfig } from '../../domain/value-objects/TransformConfig.js';
import { TransformService } from '../../domain/services/TransformService.js';

export class MergeByCodeUseCase {
    execute(data, rawConfig) {
        const config = new MergeConfig(rawConfig);
        const result = TransformService.mergeByKey(data, config);
        return new TransformResult(result, 'merge');
    }
}
