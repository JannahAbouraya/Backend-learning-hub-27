"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const treasure_controller_1 = require("../controllers/treasure.controller");
const auth_1 = require("../middleware/auth");
const validateTreasure_1 = require("../middleware/validateTreasure");
const router = (0, express_1.Router)();
router.get("/", treasure_controller_1.getAllTreasures);
router.post("/", auth_1.authMiddleware, validateTreasure_1.validateTreasure, treasure_controller_1.createTreasure);
router.get("/:id", treasure_controller_1.getTreasureById);
exports.default = router;
//# sourceMappingURL=treasure.routes.js.map