"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DishSauceModule = void 0;
const common_1 = require("@nestjs/common");
const dish_sauce_service_1 = require("./dish-sauce.service");
const dish_sauce_controller_1 = require("./dish-sauce.controller");
const typeorm_1 = require("@nestjs/typeorm");
const dish_sauce_repository_1 = require("./dish-sauce.repository");
let DishSauceModule = class DishSauceModule {
};
DishSauceModule = __decorate([
    common_1.Module({
        imports: [typeorm_1.TypeOrmModule.forFeature([dish_sauce_repository_1.DishSauceRepository])],
        providers: [dish_sauce_service_1.DishSauceService],
        controllers: [dish_sauce_controller_1.DishSauceController]
    })
], DishSauceModule);
exports.DishSauceModule = DishSauceModule;
//# sourceMappingURL=dish-sauce.module.js.map