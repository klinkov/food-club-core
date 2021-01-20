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
exports.DishSauce = void 0;
const typeorm_1 = require("typeorm");
const place_entity_1 = require("../place/place.entity");
const brand_entity_1 = require("../brand/brand.entity");
let DishSauce = class DishSauce {
};
__decorate([
    typeorm_1.PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], DishSauce.prototype, "id", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], DishSauce.prototype, "name", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", Boolean)
], DishSauce.prototype, "isActive", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", Number)
], DishSauce.prototype, "rKeeperId", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", Number)
], DishSauce.prototype, "price", void 0);
__decorate([
    typeorm_1.ManyToOne(() => place_entity_1.Place, t => t.dishSauces),
    __metadata("design:type", place_entity_1.Place)
], DishSauce.prototype, "place", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", Number)
], DishSauce.prototype, "placeId", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", Number)
], DishSauce.prototype, "brandId", void 0);
__decorate([
    typeorm_1.ManyToOne(() => brand_entity_1.Brand, d => d.dishSauces),
    __metadata("design:type", brand_entity_1.Brand)
], DishSauce.prototype, "brand", void 0);
DishSauce = __decorate([
    typeorm_1.Entity()
], DishSauce);
exports.DishSauce = DishSauce;
//# sourceMappingURL=dish-sauce.entity.js.map