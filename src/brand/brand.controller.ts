import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { BrandService } from './brand.service';
import { CreateBrandDto } from './dto/CreateBrandDto';
import { Brand } from './brand.entity';
import { EditBrandDto } from './dto/EditBrandDto';

@Controller('brand')
export class BrandController {

    constructor(private brandService: BrandService) { }

    @MessagePattern('brand-create')
    create(data: CreateBrandDto): Promise<Brand> {
        return this.brandService.create(data);
    }

    @MessagePattern('brand-edit')
    edit(data: EditBrandDto): Promise<Brand> {
        return this.brandService.edit(data);
    }

    @MessagePattern('brand-list')
    getOne(): Promise<Brand[]> {
        return this.brandService.getList();
    }

    @MessagePattern('brand-one')
    getList(id: number): Promise<Brand> {
        return this.brandService.getOne({
            id
        });
    }
}
