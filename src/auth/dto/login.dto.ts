import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, Length, Matches } from "class-validator";

export class LoginDto{
  @ApiProperty({example:"venkatarao",
                description:'Username used for login',
                minLength:3,
                maxLength:9
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-zA-Z0-9_]+$/, {
    message: "Username can contain only letters, numbers, and underscores",
  })
  @Length(3, 9, {message:"username must be 3 to 9 characters"})
  username:string;
  
  @IsString()
  @ApiProperty({example:'A12346r@',
                description:"password must be contain uppercase,lowercase,numbers and special characters",
                minLength: 6,
                maxLength: 20,})
  @IsNotEmpty()
  @Length(5, 10, {message:"password must be 5 to 10 words"})
  @Matches(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])/, {message:"password must be contain uppercase,lowercase,numbers and special characters"})
  password:string;
}