"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireRole = exports.authMiddleware = void 0;
const express_1 = require("express");
const token_1 = require("../utils/token");
const authMiddleware = (req, res, next) => {
    // TODO: read "Authorization: Bearer <token>" header
    // TODO: no header -> 401 { message: "No token provided" }
    // TODO: verify the token; invalid/expired -> 401
    // TODO: attach decoded payload to req.user, then next()
    throw new Error("Not implemented");
};
exports.authMiddleware = authMiddleware;
// BONUS
const requireRole = (role) => {
    return (req, res, next) => {
        // TODO: if req.user.role !== role -> 403 { message: "Forbidden" }
        // TODO: otherwise next()
        throw new Error("Not implemented");
    };
};
exports.requireRole = requireRole;
//# sourceMappingURL=auth.js.map