"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DishToppingModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const dish_topping_service_1 = require("./dish-topping.service");
const dish_topping_controller_1 = require("./dish-topping.controller");
const dish_topping_repository_1 = require("./dish-topping.repository");
let DishToppingModule = class DishToppingModule {
};
DishToppingModule = __decorate([
    common_1.Module({
        imports: [typeorm_1.TypeOrmModule.forFeature([dish_topping_repository_1.DishToppingRepository])],
        providers: [dish_topping_service_1.DishToppingService],
        controllers: [dish_topping_controller_1.DishToppingController]
    })
], DishToppingModule);
exports.DishToppingModule = DishToppingModule;
//# sourceMappingURL=dish-topping.module.js.map