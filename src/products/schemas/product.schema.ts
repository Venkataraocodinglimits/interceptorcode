import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";
import { Review } from "src/reviews/schemas/review.schema";
  export type ProductDocument=Product & Document;
@Schema({timestamps:true})
export class Product{
  @Prop({required:true})
  name:string;

  @Prop({required:true})
  price:Number;

  @Prop()
  description:string;

  //one products to many reviews
  @Prop({type:[{type:Types.ObjectId, ref:'Review'}]})
  review:Review[];

  //Mant to Many
  @Prop({type:[{type:Types.ObjectId, ref:'Users'}]})
  user:Types.ObjectId[];
}
export const ProductSchema=SchemaFactory.createForClass(Product);