import { Test, TestingModule } from '@nestjs/testing';
import { DishToppingController } from './dish-topping.controller';

describe('DishToppingController', () => {
  let controller: DishToppingController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DishToppingController],
    }).compile();

    controller = module.get<DishToppingController>(DishToppingController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
