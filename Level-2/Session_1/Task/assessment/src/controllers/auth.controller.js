"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const express_1 = require("express");
const register = async (req, res) => {
    // TODO: read name, email, password from req.body
    // TODO: missing fields -> 400
    // TODO: email already exists -> 400
    // TODO: hash password with bcrypt (10 rounds)
    // TODO: User.create(...)
    // TODO: 201 { message: "User registered successfully" }
    // TODO: wrap in try/catch -> 500
    throw new Error("Not implemented");
};
exports.register = register;
const login = async (req, res) => {
    // TODO: read email, password from req.body
    // TODO: find user by email; not found -> 401 "Invalid credentials"
    // TODO: bcrypt.compare; mismatch -> 401 "Invalid credentials"
    // TODO: generateToken({ id, email, role })
    // TODO: 200 { token }
    // TODO: wrap in try/catch -> 500
    throw new Error("Not implemented");
};
exports.login = login;
//# sourceMappingURL=auth.controller.js.map