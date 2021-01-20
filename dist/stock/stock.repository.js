"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StockRepository = void 0;
const PaginationRepository_1 = require("../core/repositories/PaginationRepository");
const EntityRepository_1 = require("typeorm/decorator/EntityRepository");
const stock_entity_1 = require("./stock.entity");
const stock_const_1 = require("./stock.const");
let StockRepository = class StockRepository extends PaginationRepository_1.PaginationRepository {
    constructor() {
        super(...arguments);
        this.joins = [{
                table: 'place',
                column: 'place',
                select: ['id', 'name']
            }];
        this.limit = stock_const_1.LIMIT;
        this.allowedWhere = ['placeId'];
    }
};
StockRepository = __decorate([
    EntityRepository_1.EntityRepository(stock_entity_1.Stock)
], StockRepository);
exports.StockRepository = StockRepository;
//# sourceMappingURL=stock.repository.js.map