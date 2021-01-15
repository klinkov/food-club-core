import { Test, TestingModule } from '@nestjs/testing';
import { DishTagService } from './dish-tag.service';

describe('DishTagService', () => {
  let service: DishTagService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DishTagService],
    }).compile();

    service = module.get<DishTagService>(DishTagService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
