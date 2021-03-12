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
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.Place = void 0;
const typeorm_1 = require("typeorm");
const geojson_1 = require("geojson");
const city_entity_1 = require("../placement/entities/city.entity");
const place_type_entity_1 = require("../place-type/place-type.entity");
const brand_entity_1 = require("../brand/brand.entity");
const country_entity_1 = require("../placement/entities/country.entity");
const region_entity_1 = require("../placement/entities/region.entity");
const menu_category_entity_1 = require("../menu-category/menu-category.entity");
const dish_entity_1 = require("../dish/dish.entity");
const stock_entity_1 = require("../stock/stock.entity");
const dish_topping_entity_1 = require("../dish-topping/dish-topping.entity");
const dish_sauce_entity_1 = require("../dish-sauce/dish-sauce.entity");
const constants_1 = require("../core/constants");
let Place = class Place {
};
__decorate([
    typeorm_1.PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], Place.prototype, "id", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], Place.prototype, "name", void 0);
__decorate([
    typeorm_1.Column({ default: false }),
    __metadata("design:type", Boolean)
], Place.prototype, "isActive", void 0);
__decorate([
    typeorm_1.Column({ default: false }),
    __metadata("design:type", Boolean)
], Place.prototype, "isOrderAllowed", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", String)
], Place.prototype, "email", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], Place.prototype, "description", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], Place.prototype, "homePage", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", Number)
], Place.prototype, "minimumOrderValue", void 0);
__decorate([
    typeorm_1.Column({ default: false }),
    __metadata("design:type", Boolean)
], Place.prototype, "isDelivery", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], Place.prototype, "address", void 0);
__decorate([
    typeorm_1.Column({ default: constants_1.INTEGRATION_SYSTEM_TYPE.NONE }),
    __metadata("design:type", Number)
], Place.prototype, "integrationType", void 0);
__decorate([
    typeorm_1.Column({ default: constants_1.INTEGRATION_SCHEDULE_TYPE.NONE }),
    __metadata("design:type", Number)
], Place.prototype, "integrationScheduleType", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", Number)
], Place.prototype, "typeId", void 0);
__decorate([
    typeorm_1.ManyToOne(() => place_type_entity_1.PlaceType, c => c.places),
    __metadata("design:type", place_type_entity_1.PlaceType)
], Place.prototype, "type", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", Number)
], Place.prototype, "brandId", void 0);
__decorate([
    typeorm_1.ManyToOne(() => brand_entity_1.Brand, c => c.places),
    __metadata("design:type", brand_entity_1.Brand)
], Place.prototype, "brand", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", Number)
], Place.prototype, "cityId", void 0);
__decorate([
    typeorm_1.ManyToOne(() => city_entity_1.City, c => c.places),
    __metadata("design:type", Array)
], Place.prototype, "city", void 0);
__decorate([
    typeorm_1.OneToMany(() => menu_category_entity_1.MenuCategory, c => c.place),
    __metadata("design:type", Array)
], Place.prototype, "menuCategories", void 0);
__decorate([
    typeorm_1.OneToMany(() => stock_entity_1.Stock, c => c.place),
    __metadata("design:type", Array)
], Place.prototype, "stocks", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", Number)
], Place.prototype, "countryId", void 0);
__decorate([
    typeorm_1.ManyToOne(() => country_entity_1.Country, c => c.places),
    __metadata("design:type", Array)
], Place.prototype, "country", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", Number)
], Place.prototype, "regionId", void 0);
__decorate([
    typeorm_1.ManyToOne(() => region_entity_1.Region, c => c.places),
    __metadata("design:type", region_entity_1.Region)
], Place.prototype, "region", void 0);
__decorate([
    typeorm_1.OneToMany(() => dish_entity_1.Dish, c => c.place),
    __metadata("design:type", Array)
], Place.prototype, "dishes", void 0);
__decorate([
    typeorm_1.OneToMany(() => dish_topping_entity_1.DishTopping, c => c.place),
    __metadata("design:type", Array)
], Place.prototype, "dishToppings", void 0);
__decorate([
    typeorm_1.OneToMany(() => dish_sauce_entity_1.DishSauce, c => c.place),
    __metadata("design:type", Array)
], Place.prototype, "dishSauces", void 0);
__decorate([
    typeorm_1.Column('geometry'),
    __metadata("design:type", typeof (_a = typeof geojson_1.Point !== "undefined" && geojson_1.Point) === "function" ? _a : Object)
], Place.prototype, "location", void 0);
__decorate([
    typeorm_1.Column("text", { array: true, default: {} }),
    __metadata("design:type", Array)
], Place.prototype, "images", void 0);
__decorate([
    typeorm_1.Column({ default: '', nullable: true }),
    __metadata("design:type", String)
], Place.prototype, "mainImage", void 0);
Place = __decorate([
    typeorm_1.Entity()
], Place);
exports.Place = Place;
//# sourceMappingURL=place.entity.js.map