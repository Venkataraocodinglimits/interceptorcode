import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Product, ProductDocument } from './schemas/product.schema';
import { Model } from 'mongoose';

@Injectable()
export class ProductsService {
  constructor(@InjectModel(Product.name) private productModule:Model<ProductDocument>){}

  create(dto){
    const cr=new this.productModule(dto);
    if(!cr) throw new NotFoundException("product not created");
    return cr.save();
  }
  findall(){
    return this.productModule.find();
  }
  update(id, dto){
    const ud=this.productModule.findByIdAndUpdate(id,dto, {new:true});
    if(!ud) throw new UnauthorizedException("product nou updated");
    return ud;
  }
  delete(id){
    const dl=this.productModule.findByIdAndDelete(id);
    if(!dl) throw new NotFoundException("producted not deleted");
    return dl;
  }
}
