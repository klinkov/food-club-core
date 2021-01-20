import { StockService } from './stock.service';
import { CreateStockDto } from './dto/CreateStockDto';
import { EditStockDto } from './dto/EditStockDto';
import { Stock } from './stock.entity';
import { IQueryPageResult } from 'src/core/interfaces/QueryPageResult';
import { IQueryPageGet } from 'src/core/interfaces/QueryPageGet';
export declare class StockController {
    private stockService;
    constructor(stockService: StockService);
    create(data: CreateStockDto): Promise<Stock>;
    edit(data: EditStockDto): Promise<Stock>;
    getList(data: IQueryPageGet): Promise<IQueryPageResult<Stock>>;
    getOne({ id }: {
        id: any;
    }): Promise<Stock>;
    remove({ id }: {
        id: any;
    }): Promise<void>;
}
