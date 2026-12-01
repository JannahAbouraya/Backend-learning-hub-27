"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTreasureById = exports.createTreasure = exports.getAllTreasures = void 0;
const express_1 = require("express");
const getAllTreasures = async (req, res) => {
    // TODO: read optional req.query.category
    // TODO: build filter; Treasure.find(filter)
    // TODO: 200 { message, treasures }
    throw new Error("Not implemented");
};
exports.getAllTreasures = getAllTreasures;
const createTreasure = async (req, res) => {
    // TODO: read name, category, value, description from req.body
    // TODO: Treasure.create(...)
    // TODO: 201 { message, treasure }
    // TODO: wrap in try/catch -> 500
    throw new Error("Not implemented");
};
exports.createTreasure = createTreasure;
// BONUS
const getTreasureById = async (req, res) => {
    // TODO: read req.params.id, Treasure.findById
    // TODO: not found -> 404
    // TODO: 200 { treasure }
    throw new Error("Not implemented");
};
exports.getTreasureById = getTreasureById;
//# sourceMappingURL=treasure.controller.js.map