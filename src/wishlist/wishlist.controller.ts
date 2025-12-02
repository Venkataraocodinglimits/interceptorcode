import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { WishlistService } from './wishlist.service';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('wishlist')
@ApiBearerAuth()
@Controller()
export class WishlistController {
  constructor(private wishlistService:WishlistService){}

  @Post('add')
  @ApiOperation({summary:"Add product to wishlist"})
  @ApiResponse({
    status:201,
    description:"product successfully added in wishlist",
  })
  add(@Body('userId') userId:string,
      @Body('productId') productId:string){
        return this.wishlistService.addToWishList(userId, productId);
  }
  @Delete('deleted')
  @ApiOperation({summary:"Product deleted from wishlist"})
  @ApiResponse({
    status:200,
    description:"product successfully deleted from wislist",
  })
  delete(@Body('userId') userId:string,
        @Body('producId') productId:string){
          return this.wishlistService.removeWishlist(userId, productId);
  }

  @Get(':userId')
  @ApiOperation({summary:"get user wishlist"})
  @ApiResponse({
    status:200,
    description:"Return the full wishlist from user"
  })
  findElementById(@Param('userId') userId:string){
    return this.wishlistService.getWishlist(userId);
  }
}
