import { PaginationRepository } from '../core/repositories/PaginationRepository';
import { Device } from './device.entity';
export declare class DeviceRepository extends PaginationRepository<Device> {
    joins: any[];
    limit: number;
    allowedWhere: string[];
}
