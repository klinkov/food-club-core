import { Test, TestingModule } from '@nestjs/testing';
import { DishTagController } from './dish-tag.controller';

describe('DishTagController', () => {
  let controller: DishTagController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DishTagController],
    }).compile();

    controller = module.get<DishTagController>(DishTagController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
