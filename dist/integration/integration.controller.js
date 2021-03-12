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
exports.IntegrationController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const integration_const_1 = require("./integration.const");
const integration_service_1 = require("./integration.service");
let IntegrationController = class IntegrationController {
    constructor(integrationService) {
        this.integrationService = integrationService;
    }
    getSystemList() {
        return integration_const_1.INTEGRATION_SYSTEM_TYPES;
    }
    async integration(id) {
        const isSuccess = await this.integrationService.updateMenu(id);
        return;
    }
};
__decorate([
    microservices_1.MessagePattern({ cmd: 'place-integration-types' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], IntegrationController.prototype, "getSystemList", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'place-integration-run' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], IntegrationController.prototype, "integration", null);
IntegrationController = __decorate([
    common_1.Controller(),
    __metadata("design:paramtypes", [integration_service_1.IntegrationService])
], IntegrationController);
exports.IntegrationController = IntegrationController;
//# sourceMappingURL=integration.controller.js.map