import { DeleteResult } from 'typeorm';
import { Stock } from './stock.entity';
import { CreateStockDto } from './dto/CreateStockDto';
import { EditStockDto } from './dto/EditStockDto';
import { StockRepository } from './stock.repository';
import { IQueryPageGet } from 'src/core/interfaces/QueryPageGet';
import { IQueryPageResult } from 'src/core/interfaces/QueryPageResult';
export declare class StockService {
    private stockRepository;
    constructor(stockRepository: StockRepository);
    create(data: CreateStockDto): Promise<Stock>;
    edit(data: EditStockDto): Promise<Stock>;
    getList(data: IQueryPageGet): Promise<IQueryPageResult<Stock>>;
    getOne(where: any): Promise<Stock>;
    remove(id: number): Promise<DeleteResult>;
}
