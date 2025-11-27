import { UsersService } from 'src/users/users.service';
import { AuthService } from './auth.service';
import { Body, Controller, Post, UseFilters } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { HttpExceptionFilter } from 'src/common/filters/http-exception/http-exception.filter';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService:AuthService,
              private readonly usersService:UsersService
  ){}

  @Post('register')
  async create(@Body() dto:RegisterDto){
    const dt=await this.authService.register(dto);
    const{password, ...safe}=dt as any;
    return{
      success:true,
      message:"user registered successfully",
      user:'safe'
    };
  }
  @Post('login')
  @UseFilters(HttpExceptionFilter)
 async log(@Body() lg:LoginDto){
  const result : any=await this.authService.logIn(lg);
   console.log('LOGIN RESULT => ', result);
  return {
    success: true,
    message: result.message,
    access_token: result.access_token,
  };
  }
}
