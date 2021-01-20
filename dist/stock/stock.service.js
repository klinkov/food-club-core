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
exports.StockService = void 0;
const common_1 = require("@nestjs/common");
const stock_repository_1 = require("./stock.repository");
const QueryPageGet_1 = require("../core/interfaces/QueryPageGet");
const QueryPageResult_1 = require("../core/interfaces/QueryPageResult");
let StockService = class StockService {
    constructor(stockRepository) {
        this.stockRepository = stockRepository;
    }
    create(data) {
        return this.stockRepository.add(Object.assign(Object.assign({}, data), { createdAt: new Date() }));
    }
    async edit(data) {
        const id = data.id;
        delete data.id;
        return this.stockRepository.edit(id, data);
    }
    getList(data) {
        return this.stockRepository.getPage(data);
    }
    getOne(where) {
        return this.stockRepository.findOne(where);
    }
    remove(id) {
        return this.stockRepository.delete({ id });
    }
};
StockService = __decorate([
    common_1.Injectable(),
    __metadata("design:paramtypes", [stock_repository_1.StockRepository])
], StockService);
exports.StockService = StockService;
//# sourceMappingURL=stock.service.js.map