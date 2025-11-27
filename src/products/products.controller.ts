import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ProductsService } from './products.service';
import { Roles } from 'src/common/decorators/roles/roles.decorator';

@Controller('products')
export class ProductsController {
  constructor(private productService:ProductsService){}

  @Post()
  @Roles('Admin')
  create(@Body() dto:any){
    return this.productService.create(dto);
  }

  @Get()
  getAll(){
    return this.productService.findall();
  }

  @Put()
  @Roles('Admin')
   modify(@Param('id') id, @Body() dto:any){
    return this.productService.update(id,dto);
  }

  @Delete()
  @Roles('Admon')
  remove(@Param('id') id){
    return this.productService.delete(id);
  }
  
}
