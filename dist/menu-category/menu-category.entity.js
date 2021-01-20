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
var MenuCategory_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MenuCategory = void 0;
const typeorm_1 = require("typeorm");
const dish_entity_1 = require("../dish/dish.entity");
const place_entity_1 = require("../place/place.entity");
let MenuCategory = MenuCategory_1 = class MenuCategory {
};
__decorate([
    typeorm_1.PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], MenuCategory.prototype, "id", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], MenuCategory.prototype, "name", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", Number)
], MenuCategory.prototype, "placeId", void 0);
__decorate([
    typeorm_1.ManyToOne(() => place_entity_1.Place, pl => pl.menuCategories),
    __metadata("design:type", place_entity_1.Place)
], MenuCategory.prototype, "place", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", Number)
], MenuCategory.prototype, "parentId", void 0);
__decorate([
    typeorm_1.ManyToOne(() => MenuCategory_1, client => client.childCategories),
    __metadata("design:type", MenuCategory)
], MenuCategory.prototype, "parent", void 0);
__decorate([
    typeorm_1.OneToMany(() => MenuCategory_1, client => client.parent),
    __metadata("design:type", Array)
], MenuCategory.prototype, "childCategories", void 0);
__decorate([
    typeorm_1.OneToMany(() => dish_entity_1.Dish, c => c.category),
    __metadata("design:type", Array)
], MenuCategory.prototype, "dishes", void 0);
MenuCategory = MenuCategory_1 = __decorate([
    typeorm_1.Entity()
], MenuCategory);
exports.MenuCategory = MenuCategory;
//# sourceMappingURL=menu-category.entity.js.map