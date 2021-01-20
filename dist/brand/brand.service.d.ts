import { Repository } from 'typeorm';
import { Brand } from './brand.entity';
import { CreateBrandDto } from './dto/CreateBrandDto';
import { EditBrandDto } from './dto/EditBrandDto';
import { IBrandWhereGetParams } from './interfaces/IBrandWhereParams';
export declare class BrandService {
    private brandRepository;
    constructor(brandRepository: Repository<Brand>);
    create(data: CreateBrandDto): Promise<Brand>;
    edit(data: EditBrandDto): Promise<Brand>;
    getList(): Promise<Brand[]>;
    getOne({ id, relations }: IBrandWhereGetParams): Promise<Brand>;
}
