import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ProductsModule } from './products/products.module';
import { MongooseModule } from '@nestjs/mongoose';
import { LoggerMiddleware } from './middleware/logger/logger.middleware';
import { AppRouterModule } from './routes/router.module';
import { ReviewModule } from './reviews/review.module';
import { ConfigModule } from '@nestjs/config';
import { WishlistModule } from './wishlist/wishlist.module';
@Module({
  imports: [
            ConfigModule.forRoot({ isGlobal: true }),
            MongooseModule.forRoot('mongodb+srv://admin:admin@cluster0.u0xsnms.mongodb.net/interceptors?appName=Cluster0'),
          AuthModule, 
          UsersModule, 
          ProductsModule,
          AppRouterModule, 
          ReviewModule, 
          WishlistModule,
        ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes('*');
  }
} 
