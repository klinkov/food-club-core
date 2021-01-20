"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StockController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const stock_service_1 = require("./stock.service");
const CreateStockDto_1 = require("./dto/CreateStockDto");
const EditStockDto_1 = require("./dto/EditStockDto");
const QueryPageResult_1 = require("../core/interfaces/QueryPageResult");
const QueryPageGet_1 = require("../core/interfaces/QueryPageGet");
let StockController = class StockController {
    constructor(stockService) {
        this.stockService = stockService;
    }
    create(data) {
        return this.stockService.create(data);
    }
    edit(data) {
        return this.stockService.edit(data);
    }
    getList(data) {
        return this.stockService.getList(data);
    }
    async getOne({ id }) {
        return await this.stockService.getOne({
            id
        });
    }
    async remove({ id }) {
        await this.stockService.remove(id);
    }
};
__decorate([
    microservices_1.MessagePattern({ cmd: 'stock-create' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateStockDto_1.CreateStockDto]),
    __metadata("design:returntype", Promise)
], StockController.prototype, "create", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'stock-edit' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [EditStockDto_1.EditStockDto]),
    __metadata("design:returntype", Promise)
], StockController.prototype, "edit", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'stock-page' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], StockController.prototype, "getList", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'stock-one' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], StockController.prototype, "getOne", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'stock-delete' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], StockController.prototype, "remove", null);
StockController = __decorate([
    common_1.Controller('stock'),
    __metadata("design:paramtypes", [stock_service_1.StockService])
], StockController);
exports.StockController = StockController;
//# sourceMappingURL=stock.controller.js.map