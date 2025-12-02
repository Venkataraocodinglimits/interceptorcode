
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Review } from './schemas/review.schema';
import { Product } from '../products/schemas/product.schema';
import { ReviewDto } from './dto/reviews.dto';


@Injectable()
export class ReviewsService {
  findProductById(productId: string) {
    throw new Error('Method not implemented.');
  }
  constructor(
    @InjectModel(Review.name) private reviewModel: Model<Review>,
    @InjectModel(Product.name) private productModel: Model<Product>,
  ) {}

  async createReview(dto: ReviewDto) {
    const product = await this.productModel.findById(dto.productId);
    if (!product) throw new NotFoundException('Product not found');

    const review = await this.reviewModel.create({
      rating: dto.rating,
      comment: dto.comment,
      product: dto.productId,
    });

    product.review.push(review.id);
    await product.save();

    return review;
  }

  async getReviewsByProduct(productId: string) {
    return this.reviewModel
      .find({ product: productId })
      .populate('product');
  }
}
