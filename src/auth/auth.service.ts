import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(private userService:UsersService,
              private jwtService:JwtService
  ){}
  async register(dto:RegisterDto){
    const hashedPassword=await bcrypt.hash(dto.password, 10)
    return this.userService.createUser({
     username:dto.username,
     password:hashedPassword,
     email:dto.email
  });
  }
  async logIn(lgo: LoginDto){
    const log=await this.userService.findElement(lgo.username);
    if(!log) throw new UnauthorizedException("User Not Found");
    const isMatch=await bcrypt.compare(lgo.password, log.password);
    if(!isMatch) throw new UnauthorizedException("Invalid Password");

    const payload={sub:log.id, role:log.role};
    const token=await this.jwtService.signAsync(payload);
    return {
    access_token: token,
    message: 'Login Success',   
    };

  }
}

