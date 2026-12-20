import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { randomBytes, scryptSync, timingSafeEqual } from 'crypto';
import { LoginDto } from './dto/login.dto';
import { SignupDto } from './dto/signup.dto';

interface StoredUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  passwordHash: string; // "salt:hash"
}

export type PublicUser = Omit<StoredUser, 'passwordHash'>;

const hashPassword = (password: string) => {
  const salt = randomBytes(16).toString('hex');
  return `${salt}:${scryptSync(password, salt, 64).toString('hex')}`;
};

const checkPassword = (password: string, stored: string) => {
  const [salt, hash] = stored.split(':');
  return timingSafeEqual(Buffer.from(hash, 'hex'), scryptSync(password, salt, 64));
};

/** In-memory users — passwords are salted + hashed, never stored as plain text */
@Injectable()
export class AuthService {
  private users: StoredUser[] = [];
  private nextId = 1;

  signup(dto: SignupDto): PublicUser {
    const email = dto.email.toLowerCase();
    if (this.users.some((u) => u.email === email)) {
      throw new ConflictException('An account with this email already exists');
    }
    const { password, ...rest } = dto;
    const user: StoredUser = { id: this.nextId++, ...rest, email, passwordHash: hashPassword(password) };
    this.users.push(user);
    return this.toPublic(user);
  }

  login(dto: LoginDto): PublicUser {
    const user = this.users.find((u) => u.email === dto.email.toLowerCase());
    if (!user || !checkPassword(dto.password, user.passwordHash)) {
      throw new UnauthorizedException('Wrong email or password');
    }
    return this.toPublic(user);
  }

  private toPublic({ passwordHash: _omit, ...user }: StoredUser): PublicUser {
    return user;
  }
}
