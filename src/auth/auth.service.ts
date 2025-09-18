import { Injectable, UnauthorizedException, ConflictException, Inject } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { eq } from 'drizzle-orm';
import * as bcrypt from 'bcryptjs';
import { DATABASE_CONNECTION } from '../database/database.module';
import { users } from '../database/schema';
import { RegisterDto, LoginDto } from './dto/auth.dto';
import { JwtPayload } from '../common/types';

@Injectable()
export class AuthService {
  constructor(
    @Inject(DATABASE_CONNECTION) private db: any,
    private jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const existingUser = await this.db
      .select()
      .from(users)
      .where(eq(users.email, registerDto.email))
      .limit(1);

    if (existingUser.length > 0) {
      throw new ConflictException('User already exists');
    }

    const hashedPassword = await bcrypt.hash(registerDto.password, 10);

    const [newUser] = await this.db
      .insert(users)
      .values({
        email: registerDto.email,
        password: hashedPassword,
        firstName: registerDto.firstName,
        lastName: registerDto.lastName,
        role: registerDto.role,
      })
      .returning();

    const payload: JwtPayload = {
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

  async login(loginDto: LoginDto) {
    const [user] = await this.db
      .select()
      .from(users)
      .where(eq(users.email, loginDto.email))
      .limit(1);

    if (!user || !(await bcrypt.compare(loginDto.password, user.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (user.isActive === '0') {
      throw new UnauthorizedException('Account is deactivated');
    }

    if (user.isDeleted === '1') {
      throw new UnauthorizedException('Account has been deleted');
    }

    const payload: JwtPayload = {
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

  async validateUser(payload: JwtPayload) {
    const [user] = await this.db
      .select()
      .from(users)
      .where(eq(users.id, payload.sub))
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

  async deleteUser(userId: string) {
    const result = await this.db
      .update(users)
      .set({
        isDeleted: '1',
        deletedAt: new Date(),
      })
      .where(eq(users.id, userId));

    return result;
  }

  async restoreUser(userId: string) {
    const result = await this.db
      .update(users)
      .set({
        isDeleted: '0',
        deletedAt: null,
      })
      .where(eq(users.id, userId));

    return result;
  }
}