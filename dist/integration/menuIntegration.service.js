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
exports.MenuIntegration = void 0;
const common_1 = require("@nestjs/common");
const dish_service_1 = require("../dish/dish.service");
const dish_entity_1 = require("../dish/dish.entity");
let MenuIntegration = class MenuIntegration {
    constructor(dishService) {
        this.dishService = dishService;
    }
    async update(placeId, data) {
        if (data.dishes) {
            const currentDishes = await this.dishService.getList({ placeId });
            for (const loadedDish of data.dishes) {
                const dishToUpdate = await currentDishes.find((dish) => dish.externalId === loadedDish.externalId);
                const toSave = [];
                if (dishToUpdate) {
                    if (loadedDish.getHash() !== dishToUpdate.getHash()) {
                    }
                }
                else {
                    toSave.push(loadedDish);
                }
            }
        }
    }
};
MenuIntegration = __decorate([
    common_1.Injectable(),
    __metadata("design:paramtypes", [dish_service_1.DishService])
], MenuIntegration);
exports.MenuIntegration = MenuIntegration;
//# sourceMappingURL=menuIntegration.service.js.map