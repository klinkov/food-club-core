"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPasswordHash = void 0;
const crypto = require("crypto");
function getPasswordHash(password) {
    return crypto.createHmac('sha256', String(password)).digest('hex');
}
exports.getPasswordHash = getPasswordHash;
//# sourceMappingURL=utils.js.map