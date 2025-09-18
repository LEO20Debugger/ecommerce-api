import {
  Controller,
  Post,
  Body,
  UseGuards,
  Get,
  Request,
  Param,
} from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { AuthService } from "./auth.service";
import {
  RegisterDto,
  LoginDto,
  RegisterSchema,
  LoginSchema,
} from "./dto/auth.dto";
import { Roles } from "../common/decorators/roles.decorator";
import { RolesGuard } from "../common/guards/roles.guard";
import { UserRole } from "../common/types";

@Controller("api/v1/auth")
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post("signup")
  async register(@Body() body: any) {
    const registerDto: RegisterDto = RegisterSchema.parse(body);
    return this.authService.register(registerDto);
  }

  @Post("login")
  async login(@Body() body: any) {
    const loginDto: LoginDto = LoginSchema.parse(body);
    return this.authService.login(loginDto);
  }

  @UseGuards(AuthGuard("jwt"))
  @Get("profile")
  getProfile(@Request() req) {
    return req.user;
  }

  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get("admin-only")
  adminOnly() {
    return { message: "This is admin only content" };
  }

  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles(UserRole.SELLER, UserRole.ADMIN)
  @Get("seller-access")
  sellerAccess() {
    return { message: "This is seller/admin content" };
  }

  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles(UserRole.ADMIN)
  @Post("delete/:userId")
  async softDeleteUser(@Param("userId") userId: string) {
    await this.authService.deleteUser(userId);
    return { message: "User soft deleted successfully" };
  }

  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles(UserRole.ADMIN)
  @Post("restore/:userId")
  async restoreUser(@Param("userId") userId: string) {
    await this.authService.restoreUser(userId);
    return { message: "User restored successfully" };
  }
}
