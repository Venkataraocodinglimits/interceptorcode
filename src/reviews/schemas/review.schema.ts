import { Product } from './../../products/schemas/product.schema';
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Length, Max, Min, MinLength } from 'class-validator';
import { Document, Types } from 'mongoose';


//export type ReviewDocument=HyderatedDocument<Review>;

@Schema({timestamps:true})
export class Review extends Document{
  @Prop({required:true})
  @Min(1)
  @Max(5)
  rating:number;

  @Prop({required:true})
  @Length(1, 50, {message:"comment should be 1 to 50 words"})
  comment:string;

  //many reviews for one product
  @Prop({type:Types.ObjectId, ref:'Products'})
  product:Product;
}
export const ReviewSchema=SchemaFactory.createForClass(Review);