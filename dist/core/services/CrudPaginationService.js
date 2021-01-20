"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CrudPaginationService = void 0;
const constants_1 = require("../constants");
const CrudService_1 = require("./CrudService");
class CrudPaginationService extends CrudService_1.CrudService {
    constructor(repository) {
        super(repository);
    }
    getPage(where, { page, limit, relations = constants_1.SELECT_RELATIONS.NONE }) {
        return this.repository.getPage({
            where,
            page,
            limit,
            relations
        });
    }
}
exports.CrudPaginationService = CrudPaginationService;
//# sourceMappingURL=CrudPaginationService.js.map