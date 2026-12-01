"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("../controllers/auth.controller");
const router = (0, express_1.Router)();
/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentication endpoints
 */
/**
 * @swagger
 * /auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Register a new user
 *     // TODO: complete parameters, requestBody, responses
 */
router.post("/register", auth_controller_1.register);
/**
 * @swagger
 * /auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Login and receive a JWT
 *     // TODO: complete parameters, requestBody, responses
 */
router.post("/login", auth_controller_1.login);
/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       // TODO: define properties (name, email, password, role)
 */
exports.default = router;
//# sourceMappingURL=auth.routes.js.map