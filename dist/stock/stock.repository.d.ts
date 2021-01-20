import { PaginationRepository } from '../core/repositories/PaginationRepository';
import { Stock } from './stock.entity';
export declare class StockRepository extends PaginationRepository<Stock> {
    joins: {
        table: string;
        column: string;
        select: string[];
    }[];
    limit: number;
    allowedWhere: string[];
}
