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
exports.DishTag = void 0;
const typeorm_1 = require("typeorm");
const place_entity_1 = require("../place/place.entity");
const brand_entity_1 = require("../brand/brand.entity");
let DishTag = class DishTag {
};
__decorate([
    typeorm_1.PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], DishTag.prototype, "id", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], DishTag.prototype, "name", void 0);
__decorate([
    typeorm_1.ManyToOne(() => place_entity_1.Place, t => t.dishToppings),
    __metadata("design:type", place_entity_1.Place)
], DishTag.prototype, "place", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", Number)
], DishTag.prototype, "placeId", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", Number)
], DishTag.prototype, "brandId", void 0);
__decorate([
    typeorm_1.ManyToOne(() => brand_entity_1.Brand, d => d.dishToppings),
    __metadata("design:type", brand_entity_1.Brand)
], DishTag.prototype, "brand", void 0);
DishTag = __decorate([
    typeorm_1.Entity()
], DishTag);
exports.DishTag = DishTag;
//# sourceMappingURL=dish-tag.entity.js.map