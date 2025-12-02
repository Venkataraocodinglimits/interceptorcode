import { UsersModule } from './users.module';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { Model } from 'mongoose';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private usersModule:Model<UserDocument>){}

  async createUser(data:{username:string, email:string, password:string}){
    const register=new this.usersModule({ username: data.username,
    email: data.email,
    password: data.password,
    role: 'user' });
    return register.save();
  }
  async findAll(){
    return this.usersModule.find();
  }
  async findElement(username:string){
    const find=await this.usersModule.findOne({username});
    return find;
  }
}
