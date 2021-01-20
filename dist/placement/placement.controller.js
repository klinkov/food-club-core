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
exports.PlacementController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const placement_service_1 = require("./placement.service");
const CreateCountryDto_1 = require("./dto/CreateCountryDto");
const CreateCityDto_1 = require("./dto/CreateCityDto");
const EditCityDto_1 = require("./dto/EditCityDto");
const CreateRegionDto_1 = require("./dto/CreateRegionDto");
const CityWhereDto_1 = require("./dto/CityWhereDto");
const RegionWhereDto_1 = require("./dto/RegionWhereDto");
let PlacementController = class PlacementController {
    constructor(placementService) {
        this.placementService = placementService;
    }
    createCountry(data) {
        return this.placementService.createCountry(data);
    }
    createRegion(data) {
        return this.placementService.createRegion(data);
    }
    createCity(data) {
        return this.placementService.createCity(data);
    }
    editCity(data) {
        return this.placementService.editCity(data);
    }
    getCityList(data) {
        return this.placementService.getCityList(data);
    }
    getRegionList(data) {
        return this.placementService.getRegionList(data);
    }
    getCountryList() {
        return this.placementService.getCountryList();
    }
};
__decorate([
    microservices_1.MessagePattern({ cmd: 'create-country' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateCountryDto_1.CreateCountryDto]),
    __metadata("design:returntype", Promise)
], PlacementController.prototype, "createCountry", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'create-region' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateRegionDto_1.CreateRegionDto]),
    __metadata("design:returntype", Promise)
], PlacementController.prototype, "createRegion", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'create-city' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateCityDto_1.CreateCityDto]),
    __metadata("design:returntype", Promise)
], PlacementController.prototype, "createCity", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'edit-city' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [EditCityDto_1.EditCityDto]),
    __metadata("design:returntype", Promise)
], PlacementController.prototype, "editCity", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'city-list' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CityWhereDto_1.CityWhereDto]),
    __metadata("design:returntype", Promise)
], PlacementController.prototype, "getCityList", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'region-list' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [RegionWhereDto_1.RegionWhereDto]),
    __metadata("design:returntype", Promise)
], PlacementController.prototype, "getRegionList", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'country-list' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PlacementController.prototype, "getCountryList", null);
PlacementController = __decorate([
    common_1.UsePipes(new common_1.ValidationPipe()),
    common_1.Controller('placement'),
    __metadata("design:paramtypes", [placement_service_1.PlacementService])
], PlacementController);
exports.PlacementController = PlacementController;
//# sourceMappingURL=placement.controller.js.map