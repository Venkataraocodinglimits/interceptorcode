import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ProductsService } from './products.service';
import { Roles } from 'src/common/decorators/roles/roles.decorator';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags, ApiParam, ApiBody } from '@nestjs/swagger';

@Controller()
@ApiTags('Products')
@ApiBearerAuth()
export class ProductsController {
  constructor(private productService:ProductsService){}

  @Post('/create')
  @Roles('Admin')
  @ApiOperation({summary: 'Create a new product (Admin only)'})
  @ApiResponse({ status: 201, description: 'Product created successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Only Admin can access' })
  /*@ApiBody({
    schema: {
      example: {
        name: 'Laptop',
        price: 45000,
        description: 'Good performance laptop'
      }
    }
  })*/
  create(@Body() dto:any){
    return this.productService.create(dto);
  }

  @Get('/all')
   @ApiOperation({ summary: 'Get all products' })
  @ApiResponse({ status: 200, description: 'List of products fetched successfully' })
  getAll(){
    return this.productService.findall();
  }

  @Put(':id')
  @Roles('Admin')
  @ApiOperation({ summary: 'Update product by ID (Admin only)' })
  @ApiParam({
    name: 'id',
    required: true,
    description: 'Product ID',
  })
  @ApiResponse({ status: 200, description: 'Product updated successfully' })
   @ApiBody({
    schema: {
      example: {
        name: 'Updated Laptop',
        price: 47000,
        description: 'Updated description'
      }
    }
  })
   modify(@Param('id') id, @Body() dto:any){
    return this.productService.update(id,dto);
  }

  @Delete(':id')
  @Roles('Admin')
  @ApiOperation({ summary: 'Delete product by ID (Admin only)' })
  @ApiParam({
    name: 'id',
    required: true,
    description: 'Product ID'
  })
  @ApiResponse({ status: 200, description: 'Product deleted successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Only Admin can access' })
  remove(@Param('id') id:string){
    return this.productService.delete(id);
  }
  
}
