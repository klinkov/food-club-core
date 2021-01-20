"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CrudService = void 0;
const constants_1 = require("../constants");
const BaseService_1 = require("./BaseService");
class CrudService extends BaseService_1.BaseService {
    constructor(repository) {
        super(repository);
    }
    create(data) {
        return this.repository.add(data);
    }
    edit(id, data) {
        return this.repository.edit(id, data);
    }
    delete(id) {
        return this.repository.delete(id);
    }
    getList(where, relations = constants_1.SELECT_RELATIONS.NONE) {
        return this.repository.getList(where, relations);
    }
}
exports.CrudService = CrudService;
//# sourceMappingURL=CrudService.js.map