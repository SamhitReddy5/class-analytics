"use strict";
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
exports.initializeDatabase = initializeDatabase;
var index_1 = require("./index");
/**
 * Initialize the database with tables and seed data
 */
function initializeDatabase() {
    return __awaiter(this, void 0, void 0, function () {
        var studentCount, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 8, , 9]);
                    // Create tables if they don't exist
                    return [4 /*yield*/, (0, index_1.executeTransaction)([
                            {
                                query: "\n          CREATE TABLE IF NOT EXISTS students (\n            student_id INT AUTO_INCREMENT PRIMARY KEY,\n            name VARCHAR(100) NOT NULL,\n            section VARCHAR(50) NOT NULL,\n            email VARCHAR(100) UNIQUE\n          )\n        "
                            },
                            {
                                query: "\n          CREATE TABLE IF NOT EXISTS teachers (\n            teacher_id INT AUTO_INCREMENT PRIMARY KEY,\n            name VARCHAR(100) NOT NULL,\n            subject VARCHAR(100) NOT NULL,\n            section VARCHAR(50) NOT NULL,\n            email VARCHAR(100) UNIQUE\n          )\n        "
                            },
                            {
                                query: "\n          CREATE TABLE IF NOT EXISTS midsem_scores (\n            id INT AUTO_INCREMENT PRIMARY KEY,\n            student_id INT NOT NULL,\n            es_score INT,\n            flat_score INT,\n            dbms_score INT,\n            mathematics_score INT,\n            daa_score INT,\n            FOREIGN KEY (student_id) REFERENCES students(student_id)\n          )\n        "
                            }
                        ])];
                case 1:
                    // Create tables if they don't exist
                    _a.sent();
                    return [4 /*yield*/, (0, index_1.executeQuery)('SELECT COUNT(*) as count FROM students')];
                case 2:
                    studentCount = _a.sent();
                    if (!(studentCount.rows[0].count === 0)) return [3 /*break*/, 6];
                    // Insert sample students
                    return [4 /*yield*/, (0, index_1.executeTransaction)([
                            {
                                query: 'INSERT INTO students (name, section, email) VALUES (?, ?, ?)',
                                params: ['John Doe', 'A', 'john@example.com']
                            },
                            {
                                query: 'INSERT INTO students (name, section, email) VALUES (?, ?, ?)',
                                params: ['Jane Smith', 'B', 'jane@example.com']
                            },
                            {
                                query: 'INSERT INTO students (name, section, email) VALUES (?, ?, ?)',
                                params: ['Bob Johnson', 'A', 'bob@example.com']
                            }
                        ])];
                case 3:
                    // Insert sample students
                    _a.sent();
                    // Insert sample teachers
                    return [4 /*yield*/, (0, index_1.executeTransaction)([
                            {
                                query: 'INSERT INTO teachers (name, subject, section, email) VALUES (?, ?, ?, ?)',
                                params: ['Dr. Alice Brown', 'ES', 'A', 'alice@example.com']
                            },
                            {
                                query: 'INSERT INTO teachers (name, subject, section, email) VALUES (?, ?, ?, ?)',
                                params: ['Prof. Charlie Davis', 'FLAT', 'B', 'charlie@example.com']
                            }
                        ])];
                case 4:
                    // Insert sample teachers
                    _a.sent();
                    // Insert sample midsem scores
                    return [4 /*yield*/, (0, index_1.executeTransaction)([
                            {
                                query: 'INSERT INTO midsem_scores (student_id, es_score, flat_score, dbms_score, mathematics_score, daa_score) VALUES (?, ?, ?, ?, ?, ?)',
                                params: [1, 25, 28, 22, 27, 24]
                            },
                            {
                                query: 'INSERT INTO midsem_scores (student_id, es_score, flat_score, dbms_score, mathematics_score, daa_score) VALUES (?, ?, ?, ?, ?, ?)',
                                params: [2, 23, 25, 28, 24, 26]
                            },
                            {
                                query: 'INSERT INTO midsem_scores (student_id, es_score, flat_score, dbms_score, mathematics_score, daa_score) VALUES (?, ?, ?, ?, ?, ?)',
                                params: [3, 27, 22, 25, 26, 23]
                            }
                        ])];
                case 5:
                    // Insert sample midsem scores
                    _a.sent();
                    console.log('Database initialized with seed data');
                    return [3 /*break*/, 7];
                case 6:
                    console.log('Database already contains data, skipping seed data insertion');
                    _a.label = 7;
                case 7: return [3 /*break*/, 9];
                case 8:
                    error_1 = _a.sent();
                    console.error('Error initializing database:', error_1);
                    throw error_1;
                case 9: return [2 /*return*/];
            }
        });
    });
}
// Run this function to initialize the database
if (require.main === module) {
    initializeDatabase();
}
