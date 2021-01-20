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
exports.DishType = void 0;
const typeorm_1 = require("typeorm");
const dish_entity_1 = require("../dish/dish.entity");
const brand_entity_1 = require("../brand/brand.entity");
let DishType = class DishType {
};
__decorate([
    typeorm_1.PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], DishType.prototype, "id", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], DishType.prototype, "name", void 0);
__decorate([
    typeorm_1.OneToMany(() => dish_entity_1.Dish, d => d.type),
    __metadata("design:type", Array)
], DishType.prototype, "dishes", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", Number)
], DishType.prototype, "brandId", void 0);
__decorate([
    typeorm_1.ManyToOne(() => brand_entity_1.Brand, d => d.dishTypes),
    __metadata("design:type", brand_entity_1.Brand)
], DishType.prototype, "brand", void 0);
DishType = __decorate([
    typeorm_1.Entity()
], DishType);
exports.DishType = DishType;
//# sourceMappingURL=dish-type.entity.js.map