import { PaginationRepository } from '../core/repositories/PaginationRepository';
import { EntityRepository } from 'typeorm/decorator/EntityRepository';
import { Device } from './device.entity';

@EntityRepository(Device)
export class DeviceRepository extends PaginationRepository<Device> {
	joins = [];
	limit = 20;
	allowedWhere = ['clientId', 'refreshToken'];
}
