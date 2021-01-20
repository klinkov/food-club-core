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
exports.MenuCategoryController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const menu_category_service_1 = require("./menu-category.service");
const CreateCategoryDto_1 = require("./dto/CreateCategoryDto");
const EditCategoryDto_1 = require("./dto/EditCategoryDto");
let MenuCategoryController = class MenuCategoryController {
    constructor(menuCategoryService) {
        this.menuCategoryService = menuCategoryService;
    }
    createCategory(data) {
        return this.menuCategoryService.create(data);
    }
    editCategory(data) {
        return this.menuCategoryService.edit(data);
    }
    getMenuCategoryList({ placeId }) {
        return this.menuCategoryService.getList(placeId);
    }
    getOneMenuCategory({ id }) {
        return this.menuCategoryService.getOne(id);
    }
    async removeCategory({ id }) {
        const result = await this.menuCategoryService.remove(id);
        return result;
    }
};
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-category-create' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateCategoryDto_1.CreateCategoryDto]),
    __metadata("design:returntype", Promise)
], MenuCategoryController.prototype, "createCategory", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-category-edit' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [EditCategoryDto_1.EditCategoryDto]),
    __metadata("design:returntype", Promise)
], MenuCategoryController.prototype, "editCategory", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-category-list' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], MenuCategoryController.prototype, "getMenuCategoryList", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-category-one' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], MenuCategoryController.prototype, "getOneMenuCategory", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'menu-category-remove' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], MenuCategoryController.prototype, "removeCategory", null);
MenuCategoryController = __decorate([
    common_1.Controller('menu-category'),
    common_1.UsePipes(new common_1.ValidationPipe()),
    common_1.UseInterceptors(common_1.ClassSerializerInterceptor),
    __metadata("design:paramtypes", [menu_category_service_1.MenuCategoryService])
], MenuCategoryController);
exports.MenuCategoryController = MenuCategoryController;
//# sourceMappingURL=menu-category.controller.js.map