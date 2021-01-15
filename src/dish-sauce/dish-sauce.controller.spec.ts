import { Test, TestingModule } from '@nestjs/testing';
import { DishSauceController } from './dish-sauce.controller';

describe('DishSauceController', () => {
  let controller: DishSauceController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DishSauceController],
    }).compile();

    controller = module.get<DishSauceController>(DishSauceController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
