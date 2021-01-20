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
exports.DishTypeController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const CreateDishTypeDto_1 = require("./dto/CreateDishTypeDto");
const dish_type_service_1 = require("./dish-type.service");
const EditDishTypeDto_1 = require("./dto/EditDishTypeDto");
let DishTypeController = class DishTypeController {
    constructor(dishTypeService) {
        this.dishTypeService = dishTypeService;
    }
    createDishType(data) {
        return this.dishTypeService.create(data);
    }
    editDishType(data) {
        return this.dishTypeService.edit(data);
    }
    getOneDishType({ id }) {
        return this.dishTypeService.getOne(id);
    }
    getDishType({ brandId }) {
        return this.dishTypeService.getList(brandId);
    }
    removeDishType({ id }) {
        return this.dishTypeService.remove(id);
    }
};
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-type-create' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateDishTypeDto_1.CreateDishTypeDto]),
    __metadata("design:returntype", Promise)
], DishTypeController.prototype, "createDishType", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-type-edit' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [EditDishTypeDto_1.EditDishTypeDto]),
    __metadata("design:returntype", Promise)
], DishTypeController.prototype, "editDishType", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-type-one' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DishTypeController.prototype, "getOneDishType", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-type-list' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DishTypeController.prototype, "getDishType", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-type-remove' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DishTypeController.prototype, "removeDishType", null);
DishTypeController = __decorate([
    common_1.UsePipes(new common_1.ValidationPipe()),
    common_1.UseInterceptors(common_1.ClassSerializerInterceptor),
    common_1.Controller('dish-type'),
    __metadata("design:paramtypes", [dish_type_service_1.DishTypeService])
], DishTypeController);
exports.DishTypeController = DishTypeController;
//# sourceMappingURL=dish-type.controller.js.map