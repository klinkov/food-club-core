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
exports.EditDishDto = void 0;
const class_validator_1 = require("class-validator");
class EditDishDto {
    ;
}
__decorate([
    class_validator_1.IsNumber(),
    __metadata("design:type", Number)
], EditDishDto.prototype, "id", void 0);
__decorate([
    class_validator_1.IsOptional(),
    class_validator_1.IsString(),
    __metadata("design:type", String)
], EditDishDto.prototype, "name", void 0);
__decorate([
    class_validator_1.IsOptional(),
    class_validator_1.IsString(),
    __metadata("design:type", String)
], EditDishDto.prototype, "description", void 0);
__decorate([
    class_validator_1.IsOptional(),
    class_validator_1.IsBoolean(),
    __metadata("design:type", Boolean)
], EditDishDto.prototype, "isActive", void 0);
__decorate([
    class_validator_1.IsOptional(),
    class_validator_1.IsBoolean(),
    __metadata("design:type", Boolean)
], EditDishDto.prototype, "isDelivery", void 0);
__decorate([
    class_validator_1.IsOptional(),
    class_validator_1.IsString(),
    __metadata("design:type", String)
], EditDishDto.prototype, "url", void 0);
__decorate([
    class_validator_1.IsOptional(),
    class_validator_1.IsNumber(),
    __metadata("design:type", Number)
], EditDishDto.prototype, "weight", void 0);
__decorate([
    class_validator_1.IsOptional(),
    class_validator_1.IsString(),
    __metadata("design:type", String)
], EditDishDto.prototype, "externalId", void 0);
__decorate([
    class_validator_1.IsOptional(),
    class_validator_1.IsNumber(),
    __metadata("design:type", Number)
], EditDishDto.prototype, "price", void 0);
__decorate([
    class_validator_1.IsOptional(),
    class_validator_1.IsNumber(),
    __metadata("design:type", Number)
], EditDishDto.prototype, "typeId", void 0);
__decorate([
    class_validator_1.IsOptional(),
    class_validator_1.IsNumber(),
    __metadata("design:type", Number)
], EditDishDto.prototype, "placeId", void 0);
__decorate([
    class_validator_1.IsNumber(),
    class_validator_1.IsOptional(),
    __metadata("design:type", Number)
], EditDishDto.prototype, "categoryId", void 0);
__decorate([
    class_validator_1.IsString(),
    __metadata("design:type", String)
], EditDishDto.prototype, "mainImage", void 0);
__decorate([
    class_validator_1.IsArray(),
    class_validator_1.IsOptional(),
    __metadata("design:type", Array)
], EditDishDto.prototype, "images", void 0);
__decorate([
    class_validator_1.IsBoolean(),
    class_validator_1.IsOptional(),
    __metadata("design:type", Boolean)
], EditDishDto.prototype, "isEditEnabled", void 0);
__decorate([
    class_validator_1.IsNumber(),
    __metadata("design:type", Number)
], EditDishDto.prototype, "typeId", void 0);
__decorate([
    class_validator_1.IsArray(),
    class_validator_1.IsOptional(),
    __metadata("design:type", Array)
], EditDishDto.prototype, "tags", void 0);
__decorate([
    class_validator_1.IsNumber({}, { each: true }),
    class_validator_1.IsOptional(),
    __metadata("design:type", Array)
], EditDishDto.prototype, "toppings", void 0);
__decorate([
    class_validator_1.IsNumber({}, { each: true }),
    class_validator_1.IsOptional(),
    __metadata("design:type", Array)
], EditDishDto.prototype, "sauces", void 0);
__decorate([
    class_validator_1.IsNumber({}, { each: true }),
    class_validator_1.IsOptional(),
    __metadata("design:type", Array)
], EditDishDto.prototype, "suggestions", void 0);
exports.EditDishDto = EditDishDto;
//# sourceMappingURL=EditDishDto.js.map