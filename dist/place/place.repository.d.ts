import { PaginationRepository } from '../core/repositories/PaginationRepository';
import { Place } from './place.entity';
export declare class PlaceRepository extends PaginationRepository<Place> {
    joins: {
        table: string;
        column: string;
        select: string[];
    }[];
    limit: number;
    allowedWhere: string[];
}
