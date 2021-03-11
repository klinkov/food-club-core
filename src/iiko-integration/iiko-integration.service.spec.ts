import { Test, TestingModule } from '@nestjs/testing';
import { IikoIntegrationService } from './iiko-integration.service';

describe('IicoIntegrationService', () => {
  let service: IikoIntegrationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IikoIntegrationService],
    }).compile();

    service = module.get<IikoIntegrationService>(IikoIntegrationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
