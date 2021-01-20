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
exports.DishToppingController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const dish_topping_service_1 = require("./dish-topping.service");
const CreateDishToppingDto_1 = require("./dto/CreateDishToppingDto");
const EditDishToppingDto_1 = require("./dto/EditDishToppingDto");
let DishToppingController = class DishToppingController {
    constructor(dishToppingService) {
        this.dishToppingService = dishToppingService;
    }
    createDishType(data) {
        return this.dishToppingService.create(data);
    }
    editDishType(data) {
        return this.dishToppingService.edit(data);
    }
    getOneDishType(where) {
        return this.dishToppingService.getOne(where);
    }
    getDishType(where) {
        return this.dishToppingService.getList(where);
    }
    removeDishType({ id }) {
        return this.dishToppingService.remove(id);
    }
};
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-topping-create' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateDishToppingDto_1.CreateDishToppingDto]),
    __metadata("design:returntype", Promise)
], DishToppingController.prototype, "createDishType", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-topping-edit' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [EditDishToppingDto_1.EditDishToppingDto]),
    __metadata("design:returntype", Promise)
], DishToppingController.prototype, "editDishType", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-topping-one' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DishToppingController.prototype, "getOneDishType", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-topping-list' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DishToppingController.prototype, "getDishType", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-topping-remove' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DishToppingController.prototype, "removeDishType", null);
DishToppingController = __decorate([
    common_1.UsePipes(new common_1.ValidationPipe()),
    common_1.UseInterceptors(common_1.ClassSerializerInterceptor),
    common_1.Controller('dish-topping'),
    __metadata("design:paramtypes", [dish_topping_service_1.DishToppingService])
], DishToppingController);
exports.DishToppingController = DishToppingController;
//# sourceMappingURL=dish-topping.controller.js.map