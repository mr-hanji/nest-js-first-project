import { HttpException, Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { UsersService } from 'src/users/users.service';
import bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}
  async register(registerDto: RegisterDto) {
    const user = await this.usersService.fingUserByUserName(
      registerDto.username,
    );
    if (user) {
      throw new HttpException('User already exists', 400);
    }
    registerDto.password = await bcrypt.hash(registerDto.password, 10);
    return await this.usersService.creatUser(registerDto);
  }
  async login(loginDto: LoginDto) {
    const user = await this.usersService.findUserWithPassword(
      loginDto.username,
    );
    if (!user) {
      throw new HttpException('User Not Found', 404);
    }

    const isPasswordValid = await bcrypt.compare(
      loginDto.password,
      user.password,
    );
    if (!isPasswordValid) {
      throw new HttpException('Password is wrong', 401);
    }

    const token = this.jwtService.sign({
      sub: user.id,
      username: user.username,
    });

    return {
      access_token: token,
    };
  }
}
