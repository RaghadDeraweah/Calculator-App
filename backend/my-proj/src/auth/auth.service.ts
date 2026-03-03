import {  Injectable, ConflictException, NotFoundException,UnauthorizedException,} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private userService: UsersService,private jwtService: JwtService) {}

  async signUp(name: string, email: string, password: string) {
    const user = await this.userService.findByEmail(email);
    if (user) {
      throw new ConflictException('User already exists with this email');
    }
    const hashedpswd= await bcrypt.hash(password,10);
    this.userService.create(name, email, hashedpswd);
    return {message: 'User created successfully',};

  }

  async signIn(email: string, password: string) {
    const user = await this.userService.findByEmail(email);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    const match= await bcrypt.compare(password,user.password);
    if (!match) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const payload = {
      sub: user._id,
      email: user.email,
    };

    const token = await this.jwtService.signAsync(payload);

    return {
      access_token: token,
        name: user.name
    };
  }
}