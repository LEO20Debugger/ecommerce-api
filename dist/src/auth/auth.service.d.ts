import { JwtService } from '@nestjs/jwt';
import { RegisterDto, LoginDto } from './dto/auth.dto';
import { JwtPayload } from '../common/types';
export declare class AuthService {
    private db;
    private jwtService;
    constructor(db: any, jwtService: JwtService);
    register(registerDto: RegisterDto): Promise<{
        access_token: string;
        user: {
            id: any;
            email: string;
            firstName: string;
            lastName: string;
            role: import("../common/types").UserRole;
        };
    }>;
    login(loginDto: LoginDto): Promise<{
        access_token: string;
        user: {
            id: any;
            email: any;
            firstName: any;
            lastName: any;
            role: any;
        };
    }>;
    validateUser(payload: JwtPayload): Promise<{
        id: any;
        email: any;
        firstName: any;
        lastName: any;
        role: any;
    }>;
    deleteUser(userId: string): Promise<any>;
    restoreUser(userId: string): Promise<any>;
}
