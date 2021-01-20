"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntityNotFoundException = void 0;
const common_1 = require("@nestjs/common");
class EntityNotFoundException extends common_1.NotFoundException {
    constructor(id, table) {
        super(`Entity with id = ${id} in relation ${table} not found`);
    }
}
exports.EntityNotFoundException = EntityNotFoundException;
//# sourceMappingURL=EntityNotFoundError.js.map