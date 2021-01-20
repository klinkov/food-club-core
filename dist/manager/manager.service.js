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
exports.ManagerService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const manager_entity_1 = require("./manager.entity");
const typeorm_2 = require("typeorm");
const utils_1 = require("../core/utils");
let ManagerService = class ManagerService {
    constructor(managerRepository) {
        this.managerRepository = managerRepository;
    }
    create(data) {
        const manager = new manager_entity_1.Manager();
        manager.firstName = data.firstName;
        manager.lastName = data.lastName;
        manager.email = data.email;
        manager.password = utils_1.getPasswordHash(data.password);
        manager.phoneNumber = data.phoneNumber;
        return this.managerRepository.save(manager);
    }
    async edit(data) {
        const toUpdate = await this.managerRepository.findOne({ id: data.id });
        Object.assign(toUpdate, data);
        return this.managerRepository.save(toUpdate);
    }
    getList() {
        return this.managerRepository.find();
    }
    getOne(where) {
        return this.managerRepository.findOne(where);
    }
    validate(manager, password) {
        return manager.password === utils_1.getPasswordHash(password);
    }
    remove(id) {
        return this.managerRepository.delete({ id });
    }
};
ManagerService = __decorate([
    common_1.Injectable(),
    __param(0, typeorm_1.InjectRepository(manager_entity_1.Manager)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ManagerService);
exports.ManagerService = ManagerService;
//# sourceMappingURL=manager.service.js.map