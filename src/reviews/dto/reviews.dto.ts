import { Product } from './../../products/schemas/product.schema';
import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsString, Max, Min } from "class-validator";

export class ReviewDto{
  @IsInt()
  @Min(1)
  @Max(5)
  @ApiProperty({example:5})
  rating:number;

  @ApiProperty({example:'good product'})
  @IsString()
  comment:string;

  @ApiProperty({example:"1234g56h"})
  productId:string;
}