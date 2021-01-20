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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlaceTypeService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const place_type_entity_1 = require("./place-type.entity");
let PlaceTypeService = class PlaceTypeService {
    constructor(placeTypeRepository) {
        this.placeTypeRepository = placeTypeRepository;
    }
    create(data) {
        const type = new place_type_entity_1.PlaceType();
        type.name = data.name;
        return this.placeTypeRepository.save(type);
    }
    async edit(data) {
        const type = await this.placeTypeRepository.findOne({ id: data.id });
        type.name = data.name;
        return this.placeTypeRepository.save(type);
    }
    getList() {
        return this.placeTypeRepository.find();
    }
    getOne(where) {
        return this.placeTypeRepository.findOne(where);
    }
    remove(id) {
        return this.placeTypeRepository.delete({ id });
    }
};
PlaceTypeService = __decorate([
    common_1.Injectable(),
    __param(0, typeorm_1.InjectRepository(place_type_entity_1.PlaceType)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], PlaceTypeService);
exports.PlaceTypeService = PlaceTypeService;
//# sourceMappingURL=place-type.service.js.map