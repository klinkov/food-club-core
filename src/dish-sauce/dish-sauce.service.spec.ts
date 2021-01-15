import { Test, TestingModule } from '@nestjs/testing';
import { DishSauceService } from './dish-sauce.service';

describe('DishSauceService', () => {
  let service: DishSauceService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DishSauceService],
    }).compile();

    service = module.get<DishSauceService>(DishSauceService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
