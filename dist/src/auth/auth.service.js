"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const drizzle_orm_1 = require("drizzle-orm");
const bcrypt = require("bcryptjs");
const database_module_1 = require("../database/database.module");
const schema_1 = require("../database/schema");
let AuthService = class AuthService {
    constructor(db, jwtService) {
        this.db = db;
        this.jwtService = jwtService;
    }
    async register(registerDto) {
        const existingUser = await this.db
            .select()
            .from(schema_1.users)
            .where((0, drizzle_orm_1.eq)(schema_1.users.email, registerDto.email))
            .limit(1);
        if (existingUser.length > 0) {
            throw new common_1.ConflictException('User already exists');
        }
        const hashedPassword = await bcrypt.hash(registerDto.password, 10);
        const [newUser] = await this.db
            .insert(schema_1.users)
            .values({
            email: registerDto.email,
            password: hashedPassword,
            firstName: registerDto.firstName,
            lastName: registerDto.lastName,
            role: registerDto.role,
        })
            .returning();
        const payload = {
            sub: newUser.id,
            email: registerDto.email,
            role: registerDto.role,
        };
        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: newUser.id,
                email: registerDto.email,
                firstName: registerDto.firstName,
                lastName: registerDto.lastName,
                role: registerDto.role,
            },
        };
    }
    async login(loginDto) {
        const [user] = await this.db
            .select()
            .from(schema_1.users)
            .where((0, drizzle_orm_1.eq)(schema_1.users.email, loginDto.email))
            .limit(1);
        if (!user || !(await bcrypt.compare(loginDto.password, user.password))) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        if (user.isActive === '0') {
            throw new common_1.UnauthorizedException('Account is deactivated');
        }
        if (user.isDeleted === '1') {
            throw new common_1.UnauthorizedException('Account has been deleted');
        }
        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role,
        };
        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: user.id,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
                role: user.role,
            },
        };
    }
    async validateUser(payload) {
        const [user] = await this.db
            .select()
            .from(schema_1.users)
            .where((0, drizzle_orm_1.eq)(schema_1.users.id, payload.sub))
            .limit(1);
        if (!user || user.isActive === '0' || user.isDeleted === '1') {
            return null;
        }
        return {
            id: user.id,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            role: user.role,
        };
    }
    async deleteUser(userId) {
        const result = await this.db
            .update(schema_1.users)
            .set({
            isDeleted: '1',
            deletedAt: new Date(),
        })
            .where((0, drizzle_orm_1.eq)(schema_1.users.id, userId));
        return result;
    }
    async restoreUser(userId) {
        const result = await this.db
            .update(schema_1.users)
            .set({
            isDeleted: '0',
            deletedAt: null,
        })
            .where((0, drizzle_orm_1.eq)(schema_1.users.id, userId));
        return result;
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(database_module_1.DATABASE_CONNECTION)),
    __metadata("design:paramtypes", [Object, jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map