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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DishToppingService = void 0;
const common_1 = require("@nestjs/common");
const dish_topping_repository_1 = require("./dish-topping.repository");
let DishToppingService = class DishToppingService {
    constructor(dishToppingRepository) {
        this.dishToppingRepository = dishToppingRepository;
    }
    create(data) {
        return this.dishToppingRepository.add(data);
    }
    edit(_a) {
        var { id } = _a, data = __rest(_a, ["id"]);
        return this.dishToppingRepository.edit(id, data);
    }
    getList(where) {
        let params = where;
        if (where.placeId) {
            where.placeId = [where.placeId, null];
        }
        return this.dishToppingRepository.getList(params);
    }
    getOne(where) {
        return this.dishToppingRepository.getOne(where);
    }
    remove(id) {
        return this.dishToppingRepository.delete({ id });
    }
};
DishToppingService = __decorate([
    common_1.Injectable(),
    __metadata("design:paramtypes", [dish_topping_repository_1.DishToppingRepository])
], DishToppingService);
exports.DishToppingService = DishToppingService;
//# sourceMappingURL=dish-topping.service.js.map