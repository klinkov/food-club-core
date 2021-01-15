import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Brand } from './brand.entity';
import { CreateBrandDto } from './dto/CreateBrandDto';
import { EditBrandDto } from './dto/EditBrandDto';
import { IBrandWhereGetParams } from './interfaces/IBrandWhereParams';


@Injectable()
export class BrandService {
    constructor(
        @InjectRepository(Brand)
        private brandRepository: Repository<Brand>,
    ) { }

    create(data: CreateBrandDto): Promise<Brand> {
        const brand = new Brand();
        brand.name = data.name;
        return this.brandRepository.save(brand);
    }

    async edit(data: EditBrandDto): Promise<Brand> {
        const brand = await this.brandRepository.findOne({ id: data.id });
        brand.name = data.name;
        return this.brandRepository.save(brand);
    }

    getList(): Promise<Brand[]> {
        return this.brandRepository.find();
    }

    getOne({ id, relations }: IBrandWhereGetParams): Promise<Brand> {
        return this.brandRepository.findOne(
            {
                where: {
                    id
                },
                relations
            }
        );
    }
}
