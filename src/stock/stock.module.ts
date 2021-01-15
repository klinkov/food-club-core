import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StockService } from './stock.service';
import { StockController } from './stock.controller';
import { StockRepository } from './stock.repository';

@Module({
  imports: [TypeOrmModule.forFeature([StockRepository])],
  providers: [StockService],
  controllers: [StockController]
})
export class StockModule { }
