import { Brand } from 'src/brand/brand.entity';
export declare class Manager {
    id: number;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    email: string;
    password: string;
    brandId: number;
    brand: Brand;
}
