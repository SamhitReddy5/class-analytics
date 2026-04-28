"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initializePool = initializePool;
exports.closePool = closePool;
exports.executeQuery = executeQuery;
exports.executeTransaction = executeTransaction;
var promise_1 = require("mysql2/promise");
var config_1 = require("./config");
// Global connection pool
var pool = null;
// Initialize connection pool
function initializePool() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            try {
                if (!pool) {
                    pool = promise_1.default.createPool(__assign(__assign({}, config_1.dbConfig), { waitForConnections: true, connectionLimit: 10, queueLimit: 0 }));
                    console.log('MySQL connection pool created');
                }
            }
            catch (error) {
                console.error('Error creating connection pool:', error);
                throw error;
            }
            return [2 /*return*/];
        });
    });
}
// Close connection pool
function closePool() {
    return __awaiter(this, void 0, void 0, function () {
        var error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 3, , 4]);
                    if (!pool) return [3 /*break*/, 2];
                    return [4 /*yield*/, pool.end()];
                case 1:
                    _a.sent();
                    pool = null;
                    console.log('MySQL connection pool closed');
                    _a.label = 2;
                case 2: return [3 /*break*/, 4];
                case 3:
                    error_1 = _a.sent();
                    console.error('Error closing connection pool:', error_1);
                    throw error_1;
                case 4: return [2 /*return*/];
            }
        });
    });
}
// Execute a query with parameters and return results
function executeQuery(query_1) {
    return __awaiter(this, arguments, void 0, function (query, params) {
        var connection, rows, error_2;
        if (params === void 0) { params = []; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    connection = null;
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 6, 7, 8]);
                    if (!!pool) return [3 /*break*/, 3];
                    return [4 /*yield*/, initializePool()];
                case 2:
                    _a.sent();
                    _a.label = 3;
                case 3: return [4 /*yield*/, pool.getConnection()];
                case 4:
                    connection = _a.sent();
                    return [4 /*yield*/, connection.query(query, params)];
                case 5:
                    rows = (_a.sent())[0];
                    return [2 /*return*/, { rows: rows }];
                case 6:
                    error_2 = _a.sent();
                    console.error('Error executing query:', error_2);
                    throw error_2;
                case 7:
                    if (connection) {
                        connection.release();
                    }
                    return [7 /*endfinally*/];
                case 8: return [2 /*return*/];
            }
        });
    });
}
// Execute multiple queries in a transaction
function executeTransaction(queries) {
    return __awaiter(this, void 0, void 0, function () {
        var connection, _i, queries_1, _a, query, _b, params, error_3, rollbackError_1;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    connection = null;
                    _c.label = 1;
                case 1:
                    _c.trys.push([1, 11, 16, 17]);
                    if (!!pool) return [3 /*break*/, 3];
                    return [4 /*yield*/, initializePool()];
                case 2:
                    _c.sent();
                    _c.label = 3;
                case 3: return [4 /*yield*/, pool.getConnection()];
                case 4:
                    connection = _c.sent();
                    return [4 /*yield*/, connection.query('START TRANSACTION')];
                case 5:
                    _c.sent();
                    _i = 0, queries_1 = queries;
                    _c.label = 6;
                case 6:
                    if (!(_i < queries_1.length)) return [3 /*break*/, 9];
                    _a = queries_1[_i], query = _a.query, _b = _a.params, params = _b === void 0 ? [] : _b;
                    return [4 /*yield*/, connection.query(query, params)];
                case 7:
                    _c.sent();
                    _c.label = 8;
                case 8:
                    _i++;
                    return [3 /*break*/, 6];
                case 9: return [4 /*yield*/, connection.query('COMMIT')];
                case 10:
                    _c.sent();
                    return [3 /*break*/, 17];
                case 11:
                    error_3 = _c.sent();
                    if (!connection) return [3 /*break*/, 15];
                    _c.label = 12;
                case 12:
                    _c.trys.push([12, 14, , 15]);
                    return [4 /*yield*/, connection.query('ROLLBACK')];
                case 13:
                    _c.sent();
                    return [3 /*break*/, 15];
                case 14:
                    rollbackError_1 = _c.sent();
                    console.error('Error rolling back transaction:', rollbackError_1);
                    return [3 /*break*/, 15];
                case 15: throw error_3;
                case 16:
                    if (connection) {
                        connection.release();
                    }
                    return [7 /*endfinally*/];
                case 17: return [2 /*return*/];
            }
        });
    });
}
// Use mock implementation for development
__exportStar(require("./mock"), exports);
