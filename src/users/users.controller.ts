import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { ApiBearerAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';

@Controller()
@ApiTags('Users')
@ApiBearerAuth()
export class UsersController {
  constructor(private usersService:UsersService){}

  @Post('make')
  @ApiOperation({summary:"user created"})
  @ApiResponse({ status: 201, description: 'User created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid user data' })
  make(@Body() body:{username:string, email:string, password:string}){
    return this.usersService.createUser({username:body.username, email:body.email, password:body.password});
  }
  @Get('all')
  @ApiOperation({summary:"get all users"})
  @ApiResponse({ status: 200, description: 'Users fetched successfully' })
  getAll(){
    return this.usersService.findAll();
  }
  @Get(':username')
  @ApiOperation({summary:'get the user throuh username'})
  @ApiParam({
    name: 'username',
    required: true,
    description: 'Username of the user',
    example: 'john123',
  })
  @ApiResponse({ status: 200, description: 'User found' })
  @ApiResponse({ status: 404, description: 'User not found' })
  getElement(@Param("username") username:any){
    return this.usersService.findElement(username);
  }
}
