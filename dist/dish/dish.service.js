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
exports.DishService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const dish_repository_1 = require("./dish.repository");
const dish_entity_1 = require("./dish.entity");
let DishService = class DishService {
    constructor(dishRepository) {
        this.dishRepository = dishRepository;
    }
    async create(_a) {
        var { toppings, sauces, suggestions, tags } = _a, data = __rest(_a, ["toppings", "sauces", "suggestions", "tags"]);
        const queryRunner = typeorm_1.getConnection().createQueryRunner();
        await queryRunner.startTransaction();
        const repo = queryRunner.manager.getRepository(dish_entity_1.Dish);
        try {
            const newDish = new dish_entity_1.Dish();
            Object.assign(newDish, data);
            await repo.save(newDish);
            if (toppings.length) {
                await repo
                    .createQueryBuilder()
                    .relation(dish_entity_1.Dish, "toppings")
                    .of(newDish.id)
                    .add(toppings);
            }
            if (sauces.length) {
                await repo
                    .createQueryBuilder()
                    .relation(dish_entity_1.Dish, "sauses")
                    .of(newDish.id)
                    .add(sauces);
            }
            if (tags.length) {
                await repo
                    .createQueryBuilder()
                    .relation(dish_entity_1.Dish, "tags")
                    .of(newDish.id)
                    .add(tags);
            }
            if (suggestions.length) {
                await repo
                    .createQueryBuilder()
                    .relation(dish_entity_1.Dish, "suggestions")
                    .of(newDish.id)
                    .add(suggestions);
            }
            await queryRunner.commitTransaction();
            await queryRunner.release();
            return newDish;
        }
        catch (err) {
            console.log(err);
            await queryRunner.rollbackTransaction();
            await queryRunner.release();
        }
    }
    async edit(_a) {
        var { id } = _a, rest = __rest(_a, ["id"]);
        const { toppings, suggestions, sauces, tags } = rest, data = __rest(rest, ["toppings", "suggestions", "sauces", "tags"]);
        const queryRunner = typeorm_1.getConnection().createQueryRunner();
        await queryRunner.startTransaction();
        const repo = queryRunner.manager.getRepository(dish_entity_1.Dish);
        try {
            const toUpdate = await repo.findOne(id);
            Object.assign(toUpdate, data);
            toUpdate.toppings = [];
            toUpdate.sauces = [];
            toUpdate.tags = [];
            toUpdate.suggestions = [];
            const updated = await repo.save(toUpdate);
            if (toppings.length) {
                await repo
                    .createQueryBuilder()
                    .relation(dish_entity_1.Dish, "toppings")
                    .of(id)
                    .add(toppings);
            }
            if (sauces.length) {
                await repo
                    .createQueryBuilder()
                    .relation(dish_entity_1.Dish, "sauces")
                    .of(id)
                    .add(sauces);
            }
            if (tags.length) {
                await repo
                    .createQueryBuilder()
                    .relation(dish_entity_1.Dish, "tags")
                    .of(id)
                    .add(tags);
            }
            if (suggestions.length) {
                await repo
                    .createQueryBuilder()
                    .relation(dish_entity_1.Dish, "suggestions")
                    .of(id)
                    .add(suggestions);
            }
            await queryRunner.commitTransaction();
            await queryRunner.release();
            return updated;
        }
        catch (err) {
            console.log(err);
            await queryRunner.rollbackTransaction();
            await queryRunner.release();
        }
    }
    getList(where) {
        return this.dishRepository.getList(where);
    }
    async getOne(id) {
        return this.dishRepository.findOne(id, {
            relations: ['toppings', 'sauces', 'tags', 'suggestions']
        });
    }
    getPage(data) {
        return this.dishRepository.getPage(data);
    }
    remove(id) {
        return this.dishRepository.delete({ id });
    }
};
DishService = __decorate([
    common_1.Injectable(),
    __metadata("design:paramtypes", [dish_repository_1.DishRepository])
], DishService);
exports.DishService = DishService;
//# sourceMappingURL=dish.service.js.map