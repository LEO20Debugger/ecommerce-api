"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.users = exports.deletedEnum = exports.activeEnum = exports.roleEnum = void 0;
const pg_core_1 = require("drizzle-orm/pg-core");
exports.roleEnum = (0, pg_core_1.pgEnum)('role', ['admin', 'seller', 'buyer']);
exports.activeEnum = (0, pg_core_1.pgEnum)('is_active', ['0', '1']);
exports.deletedEnum = (0, pg_core_1.pgEnum)('is_deleted', ['0', '1']);
exports.users = (0, pg_core_1.pgTable)('users', {
    id: (0, pg_core_1.uuid)('id').primaryKey().defaultRandom(),
    email: (0, pg_core_1.varchar)('email', { length: 255 }).notNull().unique(),
    password: (0, pg_core_1.varchar)('password', { length: 255 }).notNull(),
    firstName: (0, pg_core_1.varchar)('first_name', { length: 100 }).notNull(),
    lastName: (0, pg_core_1.varchar)('last_name', { length: 100 }).notNull(),
    role: (0, exports.roleEnum)('role').notNull().default('buyer'),
    isActive: (0, exports.activeEnum)('is_active').notNull().default('1'),
    isDeleted: (0, exports.deletedEnum)('is_deleted').notNull().default('0'),
    deletedAt: (0, pg_core_1.timestamp)('deleted_at'),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)('updated_at').defaultNow(),
});
//# sourceMappingURL=schema.js.map