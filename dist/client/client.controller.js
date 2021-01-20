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
exports.ClientController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const client_service_1 = require("./client.service");
const CreateClientDto_1 = require("./dto/CreateClientDto");
const EditClientDto_1 = require("./dto/EditClientDto");
let ClientController = class ClientController {
    constructor(clientService) {
        this.clientService = clientService;
    }
    create(data) {
        return this.clientService.create(data);
    }
    edit(data) {
        return this.clientService.edit(data);
    }
    getList(where) {
        return this.clientService.getList(where);
    }
    async getOne(where) {
        return await this.clientService.getOne(where);
    }
    async getPage(data) {
        return await this.clientService.getPage(data);
    }
    async remove({ id }) {
        await this.clientService.remove(id);
    }
};
__decorate([
    microservices_1.MessagePattern({ cmd: 'client-create' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateClientDto_1.CreateClientDto]),
    __metadata("design:returntype", Promise)
], ClientController.prototype, "create", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'client-edit' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [EditClientDto_1.EditClientDto]),
    __metadata("design:returntype", Promise)
], ClientController.prototype, "edit", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'client-list' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ClientController.prototype, "getList", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'client-one' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ClientController.prototype, "getOne", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'client-page' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ClientController.prototype, "getPage", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'client-delete' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ClientController.prototype, "remove", null);
ClientController = __decorate([
    common_1.UsePipes(new common_1.ValidationPipe()),
    common_1.UseInterceptors(common_1.ClassSerializerInterceptor),
    common_1.Controller(''),
    __metadata("design:paramtypes", [client_service_1.ClientService])
], ClientController);
exports.ClientController = ClientController;
//# sourceMappingURL=client.controller.js.map