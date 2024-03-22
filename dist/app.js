"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const defaultValidator_1 = require("./validator/defaultValidator");
const app = (0, express_1.default)();
const validator = new defaultValidator_1.defaultValidator();
app.get("/", (req, res) => {
    res.send("Express + TypeScript Server");
});
app.get("/validate", (req, res) => {
    validator.validate(JSON.parse('{"Number": 9}'), JSON.parse('{"type": "object","properties": {"Number": {"type": "number","minimum": 10}},"required": ["Number"]}'));
    res.send("In development");
});
exports.default = app;
