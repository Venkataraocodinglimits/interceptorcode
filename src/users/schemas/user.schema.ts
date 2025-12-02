import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";

export type UserDocument= User & Document;
@Schema()
export class User{
  @Prop({require:true})
  username:string;

  @Prop({require:true})
  password:string;

  @Prop({default:'user'})
  role:string;

   @Prop({ required: true, unique: true })
   email: string;

  @Prop({type:[{type:Types.ObjectId, ref:'Products'}]})
  products:Types.ObjectId[];
}
export const UserSchema=SchemaFactory.createForClass(User);