"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getHash = exports.getPasswordHash = void 0;
const crypto = require("crypto");
function getPasswordHash(password) {
    return crypto.createHmac('sha256', String(password)).digest('hex');
}
exports.getPasswordHash = getPasswordHash;
function getHash(data) {
    return crypto.createHmac('sha256', String(data)).digest('hex');
}
exports.getHash = getHash;
//# sourceMappingURL=utils.js.map