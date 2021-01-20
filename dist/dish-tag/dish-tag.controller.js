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
exports.DishTagController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const dish_tag_service_1 = require("./dish-tag.service");
const CreateDishTagDto_1 = require("./dto/CreateDishTagDto");
const EditDishTagDto_1 = require("./dto/EditDishTagDto");
let DishTagController = class DishTagController {
    constructor(dishTagService) {
        this.dishTagService = dishTagService;
    }
    createDishType(data) {
        return this.dishTagService.create(data);
    }
    editDishType(data) {
        return this.dishTagService.edit(data);
    }
    getOneDishType(where) {
        return this.dishTagService.getOne(where);
    }
    getDishType(where) {
        return this.dishTagService.getList(where);
    }
    removeDishType({ id }) {
        return this.dishTagService.remove(id);
    }
};
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-tag-create' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateDishTagDto_1.CreateDishTagDto]),
    __metadata("design:returntype", Promise)
], DishTagController.prototype, "createDishType", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-tag-edit' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [EditDishTagDto_1.EditDishTagDto]),
    __metadata("design:returntype", Promise)
], DishTagController.prototype, "editDishType", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-tag-one' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DishTagController.prototype, "getOneDishType", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-tag-list' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DishTagController.prototype, "getDishType", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-dish-tag-remove' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DishTagController.prototype, "removeDishType", null);
DishTagController = __decorate([
    common_1.UsePipes(new common_1.ValidationPipe()),
    common_1.UseInterceptors(common_1.ClassSerializerInterceptor),
    common_1.Controller('dish-tag'),
    __metadata("design:paramtypes", [dish_tag_service_1.DishTagService])
], DishTagController);
exports.DishTagController = DishTagController;
//# sourceMappingURL=dish-tag.controller.js.map