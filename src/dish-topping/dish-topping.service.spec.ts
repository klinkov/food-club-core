import { Test, TestingModule } from '@nestjs/testing';
import { DishToppingService } from './dish-topping.service';

describe('DishToppingService', () => {
  let service: DishToppingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DishToppingService],
    }).compile();

    service = module.get<DishToppingService>(DishToppingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
