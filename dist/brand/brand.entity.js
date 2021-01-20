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
exports.Brand = void 0;
const typeorm_1 = require("typeorm");
const manager_entity_1 = require("../manager/manager.entity");
const place_entity_1 = require("../place/place.entity");
const dish_type_entity_1 = require("../dish-type/dish-type.entity");
const dish_topping_entity_1 = require("../dish-topping/dish-topping.entity");
const dish_sauce_entity_1 = require("../dish-sauce/dish-sauce.entity");
let Brand = class Brand {
};
__decorate([
    typeorm_1.PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], Brand.prototype, "id", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], Brand.prototype, "name", void 0);
__decorate([
    typeorm_1.OneToMany(() => manager_entity_1.Manager, man => man.brand),
    __metadata("design:type", Array)
], Brand.prototype, "managers", void 0);
__decorate([
    typeorm_1.OneToMany(() => place_entity_1.Place, pl => pl.brand),
    __metadata("design:type", Array)
], Brand.prototype, "places", void 0);
__decorate([
    typeorm_1.OneToMany(() => dish_type_entity_1.DishType, dt => dt.brand),
    __metadata("design:type", Array)
], Brand.prototype, "dishTypes", void 0);
__decorate([
    typeorm_1.OneToMany(() => dish_topping_entity_1.DishTopping, c => c.place),
    __metadata("design:type", Array)
], Brand.prototype, "dishToppings", void 0);
__decorate([
    typeorm_1.OneToMany(() => dish_sauce_entity_1.DishSauce, c => c.place),
    __metadata("design:type", Array)
], Brand.prototype, "dishSauces", void 0);
Brand = __decorate([
    typeorm_1.Entity()
], Brand);
exports.Brand = Brand;
//# sourceMappingURL=brand.entity.js.map