"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DishTagModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const dish_tag_service_1 = require("./dish-tag.service");
const dish_tag_controller_1 = require("./dish-tag.controller");
const dish_tag_repository_1 = require("./dish-tag.repository");
let DishTagModule = class DishTagModule {
};
DishTagModule = __decorate([
    common_1.Module({
        imports: [typeorm_1.TypeOrmModule.forFeature([dish_tag_repository_1.DishTagRepository])],
        providers: [dish_tag_service_1.DishTagService],
        controllers: [dish_tag_controller_1.DishTagController]
    })
], DishTagModule);
exports.DishTagModule = DishTagModule;
//# sourceMappingURL=dish-tag.module.js.map