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
exports.DeviceController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const device_service_1 = require("./device.service");
const CreateDeviceDto_1 = require("./dto/CreateDeviceDto");
const EditDeviceDto_1 = require("./dto/EditDeviceDto");
let DeviceController = class DeviceController {
    constructor(deviceService) {
        this.deviceService = deviceService;
    }
    create(data) {
        return this.deviceService.create(data);
    }
    edit(data) {
        return this.deviceService.edit(data);
    }
    getList(where) {
        return this.deviceService.getList(where);
    }
    async getOne(where) {
        return await this.deviceService.getOne(where);
    }
    async remove({ id }) {
        await this.deviceService.remove(id);
    }
};
__decorate([
    microservices_1.MessagePattern({ cmd: 'device-create' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateDeviceDto_1.CreateDeviceDto]),
    __metadata("design:returntype", Promise)
], DeviceController.prototype, "create", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'device-edit' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [EditDeviceDto_1.EditDeviceDto]),
    __metadata("design:returntype", Promise)
], DeviceController.prototype, "edit", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'device-list' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DeviceController.prototype, "getList", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'device-one' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DeviceController.prototype, "getOne", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'device-delete' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DeviceController.prototype, "remove", null);
DeviceController = __decorate([
    common_1.UsePipes(new common_1.ValidationPipe()),
    common_1.UseInterceptors(common_1.ClassSerializerInterceptor),
    common_1.Controller(''),
    __metadata("design:paramtypes", [device_service_1.DeviceService])
], DeviceController);
exports.DeviceController = DeviceController;
//# sourceMappingURL=device.controller.js.map