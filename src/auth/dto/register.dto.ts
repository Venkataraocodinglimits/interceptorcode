import { Prop } from "@nestjs/mongoose";
import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString, Length } from "class-validator";

export class RegisterDto{
  @Prop({required:true})
  @ApiProperty({example:"venkat@getMaxListeners.com",
                description:"user email address",
  })
  @IsNotEmpty()
  @IsString()
  @IsEmail({},{message:"Invali email"})
  email:string;


  @ApiProperty({example:"venkatarao"})
  @IsString()
  @IsNotEmpty()
  username:string;
  
  @IsString()
  @ApiProperty({example:1234})
  @IsNotEmpty()
  @Length(5, 15)
  password:string;
}