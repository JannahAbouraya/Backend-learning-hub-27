"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyToken = exports.generateToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const generateToken = (payload) => {
    // TODO: jwt.sign with process.env.JWT_SECRET, expiresIn "1h"
    throw new Error("Not implemented");
};
exports.generateToken = generateToken;
const verifyToken = (token) => {
    // TODO: jwt.verify with process.env.JWT_SECRET
    // TODO: throw if invalid/expired
    throw new Error("Not implemented");
};
exports.verifyToken = verifyToken;
//# sourceMappingURL=token.js.map