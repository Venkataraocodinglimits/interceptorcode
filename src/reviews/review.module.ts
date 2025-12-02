import { MongooseModule } from '@nestjs/mongoose/dist/mongoose.module';
import { Module } from '@nestjs/common';
import { ReviewController } from './review.controller';
import { ReviewsService } from './review.service';
import { Review, ReviewSchema } from './schemas/review.schema';
import { Product, ProductSchema } from 'src/products/schemas/product.schema';

@Module({
  imports:[
      MongooseModule.forFeature([
        {name:Review.name, schema:ReviewSchema},
        {name:Product.name, schema:ProductSchema}
  ]),
  ],
  controllers: [ReviewController],
  providers: [ReviewsService]
})
export class ReviewModule {}
