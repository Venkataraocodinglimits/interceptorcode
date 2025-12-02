import { UsersService } from 'src/users/users.service';
import { AuthService } from './auth.service';
import { Body, Controller, Post, UseFilters } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { HttpExceptionFilter } from 'src/common/filters/http-exception/http-exception.filter';
import { ApiBadRequestResponse, ApiCreatedResponse, ApiResponse, ApiTags, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { log } from 'console';

@Controller()
@ApiTags('Auth')
export class AuthController {
  constructor(private readonly authService:AuthService,
              private readonly usersService:UsersService
  ){}

  @Post('register')
  @ApiCreatedResponse({description:"user succesfully registered"})
  @ApiBadRequestResponse({description:"validation failed"})
  create(@Body() dto:RegisterDto){
    //const dt=await this.authService.register(dto);
    return this.authService.register(dto);
    /*const{password, ...safe}=dto as any;
    return{
      success:true,
      message:"user registered successfully",
      user:'safe'
    };*/
  }
  @Post('login')
  @UseFilters(HttpExceptionFilter)
  @ApiResponse({
    description:"user logged succesfully",
    schema :{
      example:{
        message:"login successfully",
        token:"jwt.token.here"
      }
    }
  })
  @ApiUnauthorizedResponse({description:'Invalid credentials'})
  log(@Body() lg:LoginDto){
    return this.authService.logIn(lg)
  }
      /*async log(@Body() lg:LoginDto){
        const result : any=await this.authService.logIn(lg);
        return {
          success: true,
          message: result.message,
          access_token: result.access_token,
        };
        }*/
}
