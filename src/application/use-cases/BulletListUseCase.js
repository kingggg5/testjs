import { TransformResult } from '../../domain/entities/TransformResult.js';
import { BulletConfig } from '../../domain/value-objects/TransformConfig.js';
import { TransformService } from '../../domain/services/TransformService.js';

export class BulletListUseCase {
    execute(names, rawConfig, validNames = new Set()) {
        const config = new BulletConfig(rawConfig);
        const result = TransformService.formatBulletList(names, config, validNames);
        return new TransformResult(result, 'bulletList');
    }
}
