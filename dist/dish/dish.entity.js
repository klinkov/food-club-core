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
var Dish_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.Dish = void 0;
const typeorm_1 = require("typeorm");
const dish_type_entity_1 = require("../dish-type/dish-type.entity");
const place_entity_1 = require("../place/place.entity");
const menu_category_entity_1 = require("../menu-category/menu-category.entity");
const dish_topping_entity_1 = require("../dish-topping/dish-topping.entity");
const dish_sauce_entity_1 = require("../dish-sauce/dish-sauce.entity");
const dish_tag_entity_1 = require("../dish-tag/dish-tag.entity");
const HashEntity_1 = require("../core/entites/HashEntity");
let Dish = Dish_1 = class Dish extends HashEntity_1.HashEntity {
    getDataToHash() {
        return {
            name: this.name,
            description: this.description,
            price: this.price,
            isActive: this.isActive
        };
    }
};
__decorate([
    typeorm_1.PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], Dish.prototype, "id", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], Dish.prototype, "name", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], Dish.prototype, "description", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", String)
], Dish.prototype, "externalId", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", Boolean)
], Dish.prototype, "isActive", void 0);
__decorate([
    typeorm_1.Column({ type: 'float4' }),
    __metadata("design:type", Number)
], Dish.prototype, "weight", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", Number)
], Dish.prototype, "price", void 0);
__decorate([
    typeorm_1.ManyToOne(() => dish_type_entity_1.DishType, t => t.dishes),
    __metadata("design:type", dish_type_entity_1.DishType)
], Dish.prototype, "type", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", Number)
], Dish.prototype, "typeId", void 0);
__decorate([
    typeorm_1.ManyToOne(() => menu_category_entity_1.MenuCategory, c => c.dishes),
    __metadata("design:type", dish_type_entity_1.DishType)
], Dish.prototype, "category", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", Number)
], Dish.prototype, "categoryId", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], Dish.prototype, "mainImage", void 0);
__decorate([
    typeorm_1.Column("text", { array: true, default: {} }),
    __metadata("design:type", Array)
], Dish.prototype, "images", void 0);
__decorate([
    typeorm_1.ManyToOne(() => place_entity_1.Place, t => t.dishes),
    __metadata("design:type", place_entity_1.Place)
], Dish.prototype, "place", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", Number)
], Dish.prototype, "placeId", void 0);
__decorate([
    typeorm_1.ManyToMany(() => Dish_1),
    typeorm_1.JoinTable(),
    __metadata("design:type", Array)
], Dish.prototype, "suggestions", void 0);
__decorate([
    typeorm_1.ManyToMany(() => dish_topping_entity_1.DishTopping),
    typeorm_1.JoinTable(),
    __metadata("design:type", Array)
], Dish.prototype, "toppings", void 0);
__decorate([
    typeorm_1.ManyToMany(() => dish_sauce_entity_1.DishSauce),
    typeorm_1.JoinTable(),
    __metadata("design:type", Array)
], Dish.prototype, "sauces", void 0);
__decorate([
    typeorm_1.ManyToMany(() => dish_tag_entity_1.DishTag),
    typeorm_1.JoinTable(),
    __metadata("design:type", Array)
], Dish.prototype, "tags", void 0);
__decorate([
    typeorm_1.Column({ default: true }),
    __metadata("design:type", Boolean)
], Dish.prototype, "isEditEnabled", void 0);
Dish = Dish_1 = __decorate([
    typeorm_1.Entity()
], Dish);
exports.Dish = Dish;
//# sourceMappingURL=dish.entity.js.map