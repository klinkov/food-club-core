import { Injectable } from '@nestjs/common';
import { DeleteResult } from 'typeorm';
import { Stock } from './stock.entity';
import { CreateStockDto } from './dto/CreateStockDto';
import { EditStockDto } from './dto/EditStockDto';
import { IWhereStockParams } from './interfaces/IWhereStockParams';
import { StockRepository } from './stock.repository';
import { IQueryPageGet } from 'src/core/interfaces/QueryPageGet';
import { IQueryPageResult } from 'src/core/interfaces/QueryPageResult';

@Injectable()
export class StockService {
    constructor(
        private stockRepository: StockRepository,
    ) { }

    create(data: CreateStockDto): Promise<Stock> {
        return this.stockRepository.add({
            ...data,
            createdAt: new Date()
        });
    }

    async edit(data: EditStockDto): Promise<Stock> {
        const id = data.id;
        delete data.id;
        return this.stockRepository.edit(id, data)
    }

    getList(data: IQueryPageGet): Promise<IQueryPageResult<Stock>> {
        return this.stockRepository.getPage(data);
    }

    getOne(where: any): Promise<Stock> {
        return this.stockRepository.findOne(where);
    }

    remove(id: number): Promise<DeleteResult> {
        return this.stockRepository.delete({ id });
    }

}
