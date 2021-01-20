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
exports.AdminService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const admin_entity_1 = require("./admin.entity");
const utils_1 = require("../core/utils");
let AdminService = class AdminService {
    constructor(adminRepository) {
        this.adminRepository = adminRepository;
        this.init();
    }
    async init() {
        const adminCount = await this.adminRepository.count();
        if (!adminCount) {
            this.create({
                firstName: 'Admin',
                lastName: 'Admin',
                email: 'admin@admin.com',
                password: 'admin123'
            });
        }
    }
    create(data) {
        const admin = new admin_entity_1.Admin();
        admin.firstName = data.firstName;
        admin.lastName = data.lastName;
        admin.password = utils_1.getPasswordHash(data.password);
        admin.email = data.email;
        return this.adminRepository.save(admin);
    }
    async edit(data) {
        const toUpdate = await this.adminRepository.findOne({ id: data.id });
        Object.assign(toUpdate, data);
        return this.adminRepository.save(toUpdate);
    }
    getList() {
        return this.adminRepository.find();
    }
    getOne(where) {
        return this.adminRepository.findOne(where);
    }
    validate(admin, password) {
        return admin.password === utils_1.getPasswordHash(password);
    }
    remove(id) {
        return this.adminRepository.delete({ id });
    }
};
AdminService = __decorate([
    common_1.Injectable(),
    __param(0, typeorm_1.InjectRepository(admin_entity_1.Admin)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], AdminService);
exports.AdminService = AdminService;
//# sourceMappingURL=admin.service.js.map