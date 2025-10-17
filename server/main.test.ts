import { Test, TestingModule } from '@nestjs/testing';
import { WorkItemsService } from './work-items/work-items.service';
import { WorkItemsController } from './work-items/work-items.controller';

describe('WorkItemsController', () => {
  let controller: WorkItemsController;
  let service: WorkItemsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WorkItemsController],
      providers: [WorkItemsService],
    }).compile();

    controller = module.get<WorkItemsController>(WorkItemsController);
    service = module.get<WorkItemsService>(WorkItemsService);
  });

  test('should return work items', () => {
    const result = controller.findAll();
    expect(Array.isArray(result)).toBe(true);
  });

  test('should create work item', () => {
    const dto = { title: 'Test', description: 'Test Description' };
    const result = controller.create(dto);
    expect(result.title).toBe(dto.title);
    expect(result.id).toBeDefined();
  });
});