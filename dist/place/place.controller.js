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
exports.PlaceController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const place_service_1 = require("./place.service");
const CreatePlaceDto_1 = require("./dto/CreatePlaceDto");
const EditPlaceDto_1 = require("./dto/EditPlaceDto");
const QueryPageGet_1 = require("../core/interfaces/QueryPageGet");
const QueryPageResult_1 = require("../core/interfaces/QueryPageResult");
let PlaceController = class PlaceController {
    constructor(placeService) {
        this.placeService = placeService;
    }
    create(data) {
        return this.placeService.create(data);
    }
    edit(data) {
        return this.placeService.edit(data);
    }
    getList(where) {
        console.log(where);
        return this.placeService.getList(where);
    }
    async getOne({ id }) {
        return await this.placeService.getOne({
            id
        });
    }
    async getPage(data) {
        return await this.placeService.getPage(data);
    }
    async getNearest(coords, distanceInMeters) {
        await this.placeService.getNearest(coords, distanceInMeters);
    }
    async remove({ id }) {
        await this.placeService.remove(id);
    }
};
__decorate([
    microservices_1.MessagePattern({ cmd: 'place-create' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreatePlaceDto_1.CreatePlaceDto]),
    __metadata("design:returntype", Promise)
], PlaceController.prototype, "create", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'place-edit' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [EditPlaceDto_1.EditPlaceDto]),
    __metadata("design:returntype", Promise)
], PlaceController.prototype, "edit", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'place-list' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PlaceController.prototype, "getList", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'place-one' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PlaceController.prototype, "getOne", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'place-page' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PlaceController.prototype, "getPage", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'place-nearest' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, Number]),
    __metadata("design:returntype", Promise)
], PlaceController.prototype, "getNearest", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'place-delete' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PlaceController.prototype, "remove", null);
PlaceController = __decorate([
    common_1.UsePipes(new common_1.ValidationPipe()),
    common_1.UseInterceptors(common_1.ClassSerializerInterceptor),
    common_1.Controller('place'),
    __metadata("design:paramtypes", [place_service_1.PlaceService])
], PlaceController);
exports.PlaceController = PlaceController;
//# sourceMappingURL=place.controller.js.map