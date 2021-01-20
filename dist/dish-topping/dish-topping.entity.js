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
exports.DishTopping = void 0;
const typeorm_1 = require("typeorm");
const place_entity_1 = require("../place/place.entity");
const brand_entity_1 = require("../brand/brand.entity");
const dish_entity_1 = require("../dish/dish.entity");
let DishTopping = class DishTopping {
};
__decorate([
    typeorm_1.PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], DishTopping.prototype, "id", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], DishTopping.prototype, "name", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", Boolean)
], DishTopping.prototype, "isActive", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", Number)
], DishTopping.prototype, "rKeeperId", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", Number)
], DishTopping.prototype, "price", void 0);
__decorate([
    typeorm_1.ManyToOne(() => place_entity_1.Place, t => t.dishToppings),
    __metadata("design:type", place_entity_1.Place)
], DishTopping.prototype, "place", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", Number)
], DishTopping.prototype, "placeId", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", Number)
], DishTopping.prototype, "brandId", void 0);
__decorate([
    typeorm_1.ManyToOne(() => brand_entity_1.Brand, d => d.dishToppings),
    __metadata("design:type", brand_entity_1.Brand)
], DishTopping.prototype, "brand", void 0);
__decorate([
    typeorm_1.ManyToMany(() => dish_entity_1.Dish, d => d.toppings),
    __metadata("design:type", dish_entity_1.Dish)
], DishTopping.prototype, "dishes", void 0);
DishTopping = __decorate([
    typeorm_1.Entity()
], DishTopping);
exports.DishTopping = DishTopping;
//# sourceMappingURL=dish-topping.entity.js.map