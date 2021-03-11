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
exports.CreateDishDto = void 0;
const class_validator_1 = require("class-validator");
class CreateDishDto {
}
__decorate([
    class_validator_1.IsString(),
    __metadata("design:type", String)
], CreateDishDto.prototype, "name", void 0);
__decorate([
    class_validator_1.IsString(),
    __metadata("design:type", String)
], CreateDishDto.prototype, "description", void 0);
__decorate([
    class_validator_1.IsBoolean(),
    __metadata("design:type", Boolean)
], CreateDishDto.prototype, "isActive", void 0);
__decorate([
    class_validator_1.IsNumber(),
    __metadata("design:type", Number)
], CreateDishDto.prototype, "weight", void 0);
__decorate([
    class_validator_1.IsNumber(),
    __metadata("design:type", Number)
], CreateDishDto.prototype, "price", void 0);
__decorate([
    class_validator_1.IsString(),
    __metadata("design:type", String)
], CreateDishDto.prototype, "mainImage", void 0);
__decorate([
    class_validator_1.IsArray(),
    __metadata("design:type", Array)
], CreateDishDto.prototype, "images", void 0);
__decorate([
    class_validator_1.IsNumber(),
    __metadata("design:type", Number)
], CreateDishDto.prototype, "typeId", void 0);
__decorate([
    class_validator_1.IsBoolean(),
    class_validator_1.IsOptional(),
    __metadata("design:type", Boolean)
], CreateDishDto.prototype, "isEditEnabled", void 0);
__decorate([
    class_validator_1.IsOptional(),
    class_validator_1.IsString(),
    __metadata("design:type", String)
], CreateDishDto.prototype, "externalId", void 0);
__decorate([
    class_validator_1.IsNumber(),
    __metadata("design:type", Number)
], CreateDishDto.prototype, "placeId", void 0);
__decorate([
    class_validator_1.IsNumber(),
    class_validator_1.IsOptional(),
    __metadata("design:type", Number)
], CreateDishDto.prototype, "categoryId", void 0);
__decorate([
    class_validator_1.IsArray(),
    class_validator_1.IsOptional(),
    __metadata("design:type", Array)
], CreateDishDto.prototype, "toppings", void 0);
__decorate([
    class_validator_1.IsArray(),
    class_validator_1.IsOptional(),
    __metadata("design:type", Array)
], CreateDishDto.prototype, "tags", void 0);
__decorate([
    class_validator_1.IsArray(),
    class_validator_1.IsOptional(),
    __metadata("design:type", Array)
], CreateDishDto.prototype, "sauces", void 0);
__decorate([
    class_validator_1.IsNumber({}, { each: true }),
    class_validator_1.IsOptional(),
    __metadata("design:type", Array)
], CreateDishDto.prototype, "suggestions", void 0);
exports.CreateDishDto = CreateDishDto;
//# sourceMappingURL=CreateDishDto.js.map