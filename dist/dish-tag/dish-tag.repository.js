"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DishTagRepository = void 0;
const PaginationRepository_1 = require("../core/repositories/PaginationRepository");
const EntityRepository_1 = require("typeorm/decorator/EntityRepository");
const dish_tag_const_1 = require("./dish-tag.const");
const dish_tag_entity_1 = require("./dish-tag.entity");
let DishTagRepository = class DishTagRepository extends PaginationRepository_1.PaginationRepository {
    constructor() {
        super(...arguments);
        this.joins = [];
        this.limit = dish_tag_const_1.LIMIT;
        this.allowedWhere = ['placeId', 'brandId'];
    }
};
DishTagRepository = __decorate([
    EntityRepository_1.EntityRepository(dish_tag_entity_1.DishTag)
], DishTagRepository);
exports.DishTagRepository = DishTagRepository;
//# sourceMappingURL=dish-tag.repository.js.map