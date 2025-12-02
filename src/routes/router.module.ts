import { Module } from "@nestjs/common";
import { RouterModule } from "@nestjs/core";
import { AuthModule } from "src/auth/auth.module";
import { ProductsModule } from "src/products/products.module";
import { ReviewModule } from "src/reviews/review.module";
import { UsersModule } from "src/users/users.module";
import { WishlistModule } from "src/wishlist/wishlist.module";

@Module({
  imports:[
    RouterModule.register([
    {
      path:'venkat',
      children:[
        {
          path:'auth',
          module:AuthModule,
        },
        {
          path:'users',
          module:UsersModule,
        },
        {
          path:'products',
          module:ProductsModule,
        },
        {
        path:'reviews',
        module:ReviewModule,
        },
        {
          path:"wishlist",
          module:WishlistModule,
        }
      ],
    },
    ]),
  ],
})
export class AppRouterModule {}