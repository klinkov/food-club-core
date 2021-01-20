"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DishSauceRepository = void 0;
const PaginationRepository_1 = require("../core/repositories/PaginationRepository");
const EntityRepository_1 = require("typeorm/decorator/EntityRepository");
const dish_sauce_const_1 = require("./dish-sauce.const");
const dish_sauce_entity_1 = require("./dish-sauce.entity");
let DishSauceRepository = class DishSauceRepository extends PaginationRepository_1.PaginationRepository {
    constructor() {
        super(...arguments);
        this.joins = [];
        this.limit = dish_sauce_const_1.LIMIT;
        this.allowedWhere = ['placeId', 'brandId'];
    }
};
DishSauceRepository = __decorate([
    EntityRepository_1.EntityRepository(dish_sauce_entity_1.DishSauce)
], DishSauceRepository);
exports.DishSauceRepository = DishSauceRepository;
//# sourceMappingURL=dish-sauce.repository.js.map