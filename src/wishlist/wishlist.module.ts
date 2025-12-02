import { Module } from '@nestjs/common';
import { WishlistService } from './wishlist.service';
import { WishlistController } from './wishlist.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Product, ProductSchema } from 'src/products/schemas/product.schema';
import { User, UserSchema } from 'src/users/schemas/user.schema';

@Module({
  imports:[
    MongooseModule.forFeature([
      {name:User.name, schema:UserSchema},
      {name:Product.name, schema:ProductSchema,}
    ]),
  ],
  providers: [WishlistService],
  controllers: [WishlistController]
})
export class WishlistModule {}
