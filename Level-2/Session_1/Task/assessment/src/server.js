"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const app_1 = __importDefault(require("./app"));
const db_1 = require("./config/db");
const PORT = process.env.PORT || 3000;
const startServer = async () => {
    // TODO: await connectDB()
    // TODO: app.listen(PORT, ...) and log the URL
};
startServer();
//# sourceMappingURL=server.js.map