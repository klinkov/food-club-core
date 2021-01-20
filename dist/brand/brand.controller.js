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
exports.BrandController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const brand_service_1 = require("./brand.service");
const manager_service_1 = require("../manager/manager.service");
const CreateBrandDto_1 = require("./dto/CreateBrandDto");
const EditBrandDto_1 = require("./dto/EditBrandDto");
let BrandController = class BrandController {
    constructor(brandService, managerService) {
        this.brandService = brandService;
        this.managerService = managerService;
    }
    async create(data) {
        const brand = await this.brandService.create(data);
        await this.managerService.edit({
            id: data.managerId,
            brandId: brand.id
        });
        return brand;
    }
    edit(data) {
        return this.brandService.edit(data);
    }
    getOne() {
        return this.brandService.getList();
    }
    getList(params) {
        return this.brandService.getOne(params);
    }
};
__decorate([
    microservices_1.MessagePattern({ cmd: 'brand-create' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateBrandDto_1.CreateBrandDto]),
    __metadata("design:returntype", Promise)
], BrandController.prototype, "create", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'brand-edit' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [EditBrandDto_1.EditBrandDto]),
    __metadata("design:returntype", Promise)
], BrandController.prototype, "edit", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'brand-list' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], BrandController.prototype, "getOne", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'brand-one' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BrandController.prototype, "getList", null);
BrandController = __decorate([
    common_1.UsePipes(new common_1.ValidationPipe()),
    common_1.Controller(),
    __metadata("design:paramtypes", [brand_service_1.BrandService,
        manager_service_1.ManagerService])
], BrandController);
exports.BrandController = BrandController;
//# sourceMappingURL=brand.controller.js.map