import { AuthService } from "./auth.service";
import { UserRole } from "../common/types";
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    register(body: any): Promise<{
        access_token: string;
        user: {
            id: any;
            email: string;
            firstName: string;
            lastName: string;
            role: UserRole;
        };
    }>;
    login(body: any): Promise<{
        access_token: string;
        user: {
            id: any;
            email: any;
            firstName: any;
            lastName: any;
            role: any;
        };
    }>;
    getProfile(req: any): any;
    adminOnly(): {
        message: string;
    };
    sellerAccess(): {
        message: string;
    };
    softDeleteUser(userId: string): Promise<{
        message: string;
    }>;
    restoreUser(userId: string): Promise<{
        message: string;
    }>;
}
