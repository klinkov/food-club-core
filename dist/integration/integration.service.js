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
exports.IntegrationService = void 0;
const common_1 = require("@nestjs/common");
const constants_1 = require("../core/constants");
const iiko_integration_service_1 = require("../iiko-integration/iiko-integration.service");
const place_service_1 = require("../place/place.service");
const menuIntegration_service_1 = require("./menuIntegration.service");
let IntegrationService = class IntegrationService {
    constructor(iikoIntegrationService, menuIntegration, placeService) {
        this.iikoIntegrationService = iikoIntegrationService;
        this.menuIntegration = menuIntegration;
        this.placeService = placeService;
    }
    getIntegrationSystemInstance(system) {
        switch (system) {
            case constants_1.INTEGRATION_SYSTEM_TYPE.IIKO: {
                return this.iikoIntegrationService;
            }
            default: {
                return null;
            }
        }
    }
    async updateMenu(placeId) {
        try {
            const place = await this.placeService.getOne({ id: placeId });
            const integrationSystem = this.getIntegrationSystemInstance(place.integrationType);
            if (!integrationSystem) {
                return false;
            }
            const menuData = await integrationSystem.getMenuTree();
            await this.menuIntegration.update(placeId, menuData);
            return true;
        }
        catch (err) {
            return false;
        }
    }
};
IntegrationService = __decorate([
    common_1.Injectable(),
    __metadata("design:paramtypes", [iiko_integration_service_1.IikoIntegrationService,
        menuIntegration_service_1.MenuIntegration,
        place_service_1.PlaceService])
], IntegrationService);
exports.IntegrationService = IntegrationService;
//# sourceMappingURL=integration.service.js.map