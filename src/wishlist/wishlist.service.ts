import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from 'src/products/schemas/product.schema';
import { User, UserDocument } from 'src/users/schemas/user.schema';

@Injectable()
export class WishlistService {
  constructor(@InjectModel(User.name) private userModel:Model<UserDocument>,
              @InjectModel(Product.name) private productModel:Model<ProductDocument>
  ){}
  async addToWishList(userId:string, productId:string){
    await this.userModel.findByIdAndUpdate(
      userId,
      {$addToSet:{wishlist:productId}},
      {new:true}
    )
    await this.productModel.findByIdAndUpdate(
      productId,
      {$addToSet:{wishlist:userId}}
    );
    return {message:"product added wishlists"};
  }
  async removeWishlist(userId:string, productId:string){
    await this.userModel.findByIdAndUpdate(
      userId,
      {$pull:{wishlist:productId}},
    )
    await this.productModel.findByIdAndUpdate(
      productId,
      {$pull:{wishlist:userId}},
    );
    return {message:"produt deleted successfully"};
  }
  async getWishlist(userId:string){
    await this.userModel.findById(userId).populate('wishlist').select("username wishlist")

  }
}
