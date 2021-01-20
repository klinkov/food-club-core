"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlacementModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const placement_service_1 = require("./placement.service");
const placement_controller_1 = require("./placement.controller");
const city_entity_1 = require("./entities/city.entity");
const region_entity_1 = require("./entities/region.entity");
const country_entity_1 = require("./entities/country.entity");
let PlacementModule = class PlacementModule {
};
PlacementModule = __decorate([
    common_1.Module({
        imports: [typeorm_1.TypeOrmModule.forFeature([city_entity_1.City, region_entity_1.Region, country_entity_1.Country])],
        providers: [placement_service_1.PlacementService],
        controllers: [placement_controller_1.PlacementController]
    })
], PlacementModule);
exports.PlacementModule = PlacementModule;
//# sourceMappingURL=placement.module.js.map