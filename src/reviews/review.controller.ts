import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ReviewDto } from './dto/reviews.dto';
import { ReviewsService } from './review.service';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';

@Controller()
@ApiTags('review')
@ApiBearerAuth()
export class ReviewController {
  constructor(private readonly reviewsService:ReviewsService){}

  @Post('register')
  @ApiBody({ type: ReviewDto })
  @ApiResponse({ status: 201, description: 'Review created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  @ApiOperation({summary:'create a review'})
  register(@Body() reviewDto:ReviewDto){
    return this.reviewsService.createReview(reviewDto);
  }

  @Get(':id')
  @ApiParam({
    name: 'id',
    required: true,
    description: 'Product ID',
  })
  @ApiResponse({
    status: 200,
    description: 'List of reviews retrieved successfully',
  })
  @ApiResponse({ status: 404, description: 'Product not found' })
  @ApiOperation({summary:'get all reviews'})
  getProductById(@Param('id') productId:string){
    return this.reviewsService.getReviewsByProduct(productId)
  }
}
