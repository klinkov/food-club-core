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
exports.DishSauceController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const dish_sauce_service_1 = require("./dish-sauce.service");
const CreateDishSauceDto_1 = require("./dto/CreateDishSauceDto");
const EditDishSauceDto_1 = require("./dto/EditDishSauceDto");
let DishSauceController = class DishSauceController {
    constructor(dishSauceService) {
        this.dishSauceService = dishSauceService;
    }
    createDishType(data) {
        return this.dishSauceService.create(data);
    }
    editDishType(data) {
        return this.dishSauceService.edit(data);
    }
    getOneDishType(where) {
        return this.dishSauceService.getOne(where);
    }
    getDishType(where) {
        return this.dishSauceService.getList(where);
    }
    removeDishType({ id }) {
        return this.dishSauceService.remove(id);
    }
};
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-sauce-create' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateDishSauceDto_1.CreateDishSauceDto]),
    __metadata("design:returntype", Promise)
], DishSauceController.prototype, "createDishType", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-sauce-edit' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [EditDishSauceDto_1.EditDishSauceDto]),
    __metadata("design:returntype", Promise)
], DishSauceController.prototype, "editDishType", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-sauce-one' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DishSauceController.prototype, "getOneDishType", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-sauce-list' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DishSauceController.prototype, "getDishType", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-sauce-remove' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DishSauceController.prototype, "removeDishType", null);
DishSauceController = __decorate([
    common_1.UsePipes(new common_1.ValidationPipe()),
    common_1.UseInterceptors(common_1.ClassSerializerInterceptor),
    common_1.Controller('dish-topping'),
    __metadata("design:paramtypes", [dish_sauce_service_1.DishSauceService])
], DishSauceController);
exports.DishSauceController = DishSauceController;
//# sourceMappingURL=dish-sauce.controller.js.map