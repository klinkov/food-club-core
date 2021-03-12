"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IntegrationModule = void 0;
const common_1 = require("@nestjs/common");
const integration_service_1 = require("./integration.service");
const iiko_integration_module_1 = require("../iiko-integration/iiko-integration.module");
const dish_module_1 = require("../dish/dish.module");
const place_module_1 = require("../place/place.module");
const menuIntegration_service_1 = require("./menuIntegration.service");
const integration_controller_1 = require("./integration.controller");
let IntegrationModule = class IntegrationModule {
};
IntegrationModule = __decorate([
    common_1.Module({
        imports: [
            common_1.forwardRef(() => place_module_1.PlaceModule),
            dish_module_1.DishModule,
            common_1.HttpModule,
            iiko_integration_module_1.IikoIntegrationModule
        ],
        providers: [integration_service_1.IntegrationService, menuIntegration_service_1.MenuIntegration],
        controllers: [integration_controller_1.IntegrationController],
        exports: [integration_service_1.IntegrationService]
    })
], IntegrationModule);
exports.IntegrationModule = IntegrationModule;
//# sourceMappingURL=integration.module.js.map