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
exports.PlaceTypeController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const place_type_service_1 = require("./place-type.service");
const CreateTypeDto_1 = require("./dto/CreateTypeDto");
const EditTypeDto_1 = require("./dto/EditTypeDto");
let PlaceTypeController = class PlaceTypeController {
    constructor(placeTypeService) {
        this.placeTypeService = placeTypeService;
    }
    create(data) {
        return this.placeTypeService.create(data);
    }
    edit(data) {
        return this.placeTypeService.edit(data);
    }
    getList() {
        return this.placeTypeService.getList();
    }
    async getOne({ id }) {
        return await this.placeTypeService.getOne({
            id
        });
    }
    async remove({ id }) {
        await this.placeTypeService.remove(id);
    }
};
__decorate([
    microservices_1.MessagePattern({ cmd: 'place-type-create' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateTypeDto_1.CreateTypeDto]),
    __metadata("design:returntype", Promise)
], PlaceTypeController.prototype, "create", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'place-type-edit' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [EditTypeDto_1.EditTypeDto]),
    __metadata("design:returntype", Promise)
], PlaceTypeController.prototype, "edit", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'place-type-list' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PlaceTypeController.prototype, "getList", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'place-type-one' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PlaceTypeController.prototype, "getOne", null);
__decorate([
    microservices_1.MessagePattern({ cmd: 'place-type-delete' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PlaceTypeController.prototype, "remove", null);
PlaceTypeController = __decorate([
    common_1.UsePipes(new common_1.ValidationPipe()),
    common_1.UseInterceptors(common_1.ClassSerializerInterceptor),
    common_1.Controller('place-type'),
    __metadata("design:paramtypes", [place_type_service_1.PlaceTypeService])
], PlaceTypeController);
exports.PlaceTypeController = PlaceTypeController;
//# sourceMappingURL=place-type.controller.js.map