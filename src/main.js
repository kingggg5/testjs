import { SampleDataRepository } from './infrastructure/repositories/SampleDataRepository.js';
import { JsonParser } from './infrastructure/adapters/JsonParser.js';
import { TransformViewModel } from './presentation/view-models/TransformViewModel.js';
import { NotificationService } from './presentation/services/NotificationService.js';
import { TransformController } from './presentation/controllers/TransformController.js';

const repository = new SampleDataRepository();
const jsonParser = new JsonParser();
const viewModel = new TransformViewModel();
const notifier = new NotificationService();

const controller = new TransformController({
    repository,
    jsonParser,
    viewModel,
    notifier
});

controller.init();
