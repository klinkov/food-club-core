import { Controller, UsePipes, ValidationPipe } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { BrandService } from './brand.service';
import { Brand } from './brand.entity';
import { ManagerService } from '../manager/manager.service';
import { CreateBrandDto } from './dto/CreateBrandDto';
import { EditBrandDto } from './dto/EditBrandDto';
import { IBrandWhereGetParams } from './interfaces/IBrandWhereParams';


@UsePipes(new ValidationPipe())
@Controller()
export class BrandController {

    constructor(
        private brandService: BrandService,
        private managerService: ManagerService) { }

    @MessagePattern({ cmd: 'brand-create' })
    async create(data: CreateBrandDto): Promise<Brand> {
        const brand = await this.brandService.create(data);
        await this.managerService.edit({
            id: data.managerId,
            brandId: brand.id
        });
        return brand;
    }

    @MessagePattern({ cmd: 'brand-edit' })
    edit(data: EditBrandDto): Promise<Brand> {
        return this.brandService.edit(data);
    }

    @MessagePattern({ cmd: 'brand-list' })
    getOne(): Promise<Brand[]> {
        return this.brandService.getList();
    }

    @MessagePattern({ cmd: 'brand-one' })
    getList(params: IBrandWhereGetParams): Promise<Brand> {
        return this.brandService.getOne(params);
    }
    
}
