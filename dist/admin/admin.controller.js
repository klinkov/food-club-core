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
exports.AdminController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const class_transformer_1 = require("class-transformer");
const CreateAdminDto_1 = require("./dto/CreateAdminDto");
const admin_service_1 = require("./admin.service");
const EditAdminDto_1 = require("./dto/EditAdminDto");
const ValidateAdminDto_1 = require("./dto/ValidateAdminDto");
let AdminController = class AdminController {
    constructor(adminService) {
        this.adminService = adminService;
    }
    create(data) {
        return this.adminService.create(data);
    }
    edit(data) {
        return this.adminService.edit(data);
    }
    getOne() {
        return this.adminService.getList();
    }
    async getList({ id }) {
        return await this.adminService.getOne({
            id
        });
    }
    async remove({ id }) {
        await this.adminService.remove(id);
    }
    async validate(data) {
        const admin = await this.adminService.getOne({ email: data.email });
        if (!admin) {
            return {
                isValid: false
            };
        }
        const result = await this.adminService.validate(admin, data.password);
        return {
            isValid: result,
            entity: class_transformer_1.classToPlain(admin)
        };
    }
};
__decorate([
    microservices_1.MessagePattern({ cmd: 'admin-create' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateAdminDto_1.CreateAdminDto]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "create", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'admin-edit' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [EditAdminDto_1.EditAdminDto]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "edit", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'admin-list' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "getOne", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'admin-one' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "getList", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'admin-delete' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "remove", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'admin-validate' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ValidateAdminDto_1.ValidateAdminDto]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "validate", null);
AdminController = __decorate([
    common_1.UsePipes(new common_1.ValidationPipe()),
    common_1.UseInterceptors(common_1.ClassSerializerInterceptor),
    common_1.Controller('admin'),
    __metadata("design:paramtypes", [admin_service_1.AdminService])
], AdminController);
exports.AdminController = AdminController;
//# sourceMappingURL=admin.controller.js.map