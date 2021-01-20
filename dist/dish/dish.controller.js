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
exports.DishController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const CreateDishDto_1 = require("./dto/CreateDishDto");
const dish_service_1 = require("./dish.service");
const EditDishDto_1 = require("./dto/EditDishDto");
const QueryPageGet_1 = require("../core/interfaces/QueryPageGet");
const QueryPageResult_1 = require("../core/interfaces/QueryPageResult");
let DishController = class DishController {
    constructor(dishService) {
        this.dishService = dishService;
    }
    createDish(data) {
        return this.dishService.create(data);
    }
    getList(data) {
        return this.dishService.getList(data);
    }
    getPage(data) {
        return this.dishService.getPage(data);
    }
    getOneDish({ id }) {
        return this.dishService.getOne(id);
    }
    editDish(data) {
        return this.dishService.edit(data);
    }
    removeDish({ id }) {
        return this.dishService.remove(id);
    }
};
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-create' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateDishDto_1.CreateDishDto]),
    __metadata("design:returntype", Promise)
], DishController.prototype, "createDish", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-list' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DishController.prototype, "getList", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-page' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DishController.prototype, "getPage", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-one' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DishController.prototype, "getOneDish", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-edit' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [EditDishDto_1.EditDishDto]),
    __metadata("design:returntype", Promise)
], DishController.prototype, "editDish", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-remove' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DishController.prototype, "removeDish", null);
DishController = __decorate([
    common_1.UsePipes(new common_1.ValidationPipe()),
    common_1.UseInterceptors(common_1.ClassSerializerInterceptor),
    common_1.Controller('dish'),
    __metadata("design:paramtypes", [dish_service_1.DishService])
], DishController);
exports.DishController = DishController;
//# sourceMappingURL=dish.controller.js.map