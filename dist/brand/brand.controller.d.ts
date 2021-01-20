import { BrandService } from './brand.service';
import { Brand } from './brand.entity';
import { ManagerService } from '../manager/manager.service';
import { CreateBrandDto } from './dto/CreateBrandDto';
import { EditBrandDto } from './dto/EditBrandDto';
import { IBrandWhereGetParams } from './interfaces/IBrandWhereParams';
export declare class BrandController {
    private brandService;
    private managerService;
    constructor(brandService: BrandService, managerService: ManagerService);
    create(data: CreateBrandDto): Promise<Brand>;
    edit(data: EditBrandDto): Promise<Brand>;
    getOne(): Promise<Brand[]>;
    getList(params: IBrandWhereGetParams): Promise<Brand>;
}
