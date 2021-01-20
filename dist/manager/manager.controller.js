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
exports.ManagerController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const manager_service_1 = require("./manager.service");
const CreateManagerDto_1 = require("./dto/CreateManagerDto");
const EditManagerDto_1 = require("./dto/EditManagerDto");
const ValidateAdminDto_1 = require("../admin/dto/ValidateAdminDto");
const class_transformer_1 = require("class-transformer");
let ManagerController = class ManagerController {
    constructor(managerService) {
        this.managerService = managerService;
    }
    create(data) {
        return this.managerService.create(data);
    }
    edit(data) {
        return this.managerService.edit(data);
    }
    getList() {
        return this.managerService.getList();
    }
    getOne({ id }) {
        return this.managerService.getOne({
            id
        });
    }
    async validate(data) {
        const manager = await this.managerService.getOne({ email: data.email });
        if (!manager) {
            return {
                isValid: false
            };
        }
        const result = await this.managerService.validate(manager, data.password);
        return {
            isValid: result,
            entity: class_transformer_1.classToPlain(manager)
        };
    }
    async remove({ id }) {
        await this.managerService.remove(id);
    }
};
__decorate([
    microservices_1.MessagePattern({ cmd: 'manager-create' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateManagerDto_1.CreateManagerDto]),
    __metadata("design:returntype", Promise)
], ManagerController.prototype, "create", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'manager-edit' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [EditManagerDto_1.EditManagerDto]),
    __metadata("design:returntype", Promise)
], ManagerController.prototype, "edit", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'manager-list' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ManagerController.prototype, "getList", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'manager-one' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ManagerController.prototype, "getOne", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'manager-validate' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [ValidateAdminDto_1.ValidateAdminDto]),
    __metadata("design:returntype", Promise)
], ManagerController.prototype, "validate", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'manager-delete' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ManagerController.prototype, "remove", null);
ManagerController = __decorate([
    common_1.Controller('manager'),
    common_1.UsePipes(new common_1.ValidationPipe()),
    common_1.UseInterceptors(common_1.ClassSerializerInterceptor),
    __metadata("design:paramtypes", [manager_service_1.ManagerService])
], ManagerController);
exports.ManagerController = ManagerController;
//# sourceMappingURL=manager.controller.js.map