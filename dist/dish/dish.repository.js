"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DishRepository = void 0;
const PaginationRepository_1 = require("../core/repositories/PaginationRepository");
const EntityRepository_1 = require("typeorm/decorator/EntityRepository");
const dish_const_1 = require("./dish.const");
const dish_entity_1 = require("./dish.entity");
let DishRepository = class DishRepository extends PaginationRepository_1.PaginationRepository {
    constructor() {
        super(...arguments);
        this.joins = [{
                table: 'dish-tag',
                column: 'tags'
            }, {
                table: 'dish-topping',
                column: 'toppings'
            },
            {
                table: 'dish-sauce',
                column: 'sauces'
            },
            {
                table: 'dish',
                column: 'suggestions'
            }];
        this.limit = dish_const_1.LIMIT;
        this.allowedWhere = ['placeId', 'typeId', 'categoryId'];
    }
};
DishRepository = __decorate([
    EntityRepository_1.EntityRepository(dish_entity_1.Dish)
], DishRepository);
exports.DishRepository = DishRepository;
//# sourceMappingURL=dish.repository.js.map