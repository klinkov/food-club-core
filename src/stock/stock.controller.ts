import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { StockService } from './stock.service';
import { CreateStockDto } from './dto/CreateStockDto';
import { EditStockDto } from './dto/EditStockDto';
import { Stock } from './stock.entity';
import { IQueryPageResult } from 'src/core/interfaces/QueryPageResult';
import { IQueryPageGet } from 'src/core/interfaces/QueryPageGet';

@Controller('stock')
export class StockController {

    constructor(private stockService: StockService) { }

    @MessagePattern({ cmd: 'stock-create' })
    create(data: CreateStockDto): Promise<Stock> {
        return this.stockService.create(data);
    }

    @MessagePattern({ cmd: 'stock-edit' })
    edit(data: EditStockDto): Promise<Stock> {
        return this.stockService.edit(data);
    }

    @MessagePattern({ cmd: 'stock-page' })
    getList(data: IQueryPageGet): Promise<IQueryPageResult<Stock>> {
        return this.stockService.getList(data);
    }

    @MessagePattern({ cmd: 'stock-one' })
    async getOne({ id }): Promise<Stock> {
        return await this.stockService.getOne({
            id
        });
    }

    @MessagePattern({ cmd: 'stock-delete' })
    async remove({ id }): Promise<void> {
        await this.stockService.remove(id);
    }
}
