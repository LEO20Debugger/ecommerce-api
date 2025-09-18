import { z } from "zod";
import { UserRole } from "../../common/types";
export declare const RegisterSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
    firstName: z.ZodString;
    lastName: z.ZodString;
    role: z.ZodDefault<z.ZodOptional<z.ZodNativeEnum<typeof UserRole>>>;
}, "strip", z.ZodTypeAny, {
    password?: string;
    role?: UserRole;
    email?: string;
    firstName?: string;
    lastName?: string;
}, {
    password?: string;
    role?: UserRole;
    email?: string;
    firstName?: string;
    lastName?: string;
}>;
export declare const LoginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    password?: string;
    email?: string;
}, {
    password?: string;
    email?: string;
}>;
export type RegisterDto = z.infer<typeof RegisterSchema>;
export type LoginDto = z.infer<typeof LoginSchema>;
