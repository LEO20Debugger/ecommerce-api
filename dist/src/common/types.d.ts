export declare enum UserRole {
    ADMIN = "admin",
    SELLER = "seller",
    BUYER = "buyer"
}
export interface JwtPayload {
    sub: string;
    email: string;
    role: UserRole;
}
