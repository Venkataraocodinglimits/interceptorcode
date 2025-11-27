import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { map, Observable, timestamp } from 'rxjs';

@Injectable()
export class TransformInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler) {
    const startTime=Date.now();
    const request=context.switchToHttp().getRequest();
    return next.handle().pipe(
      map((data)=>({
        success:true,
        data,
        timestamp:new Date().toISOString(),
        performance:{
          responsetime:`${Date.now()-startTime}`,
          method:request.method,
          endpoint:request.url,
        }
      }))
    )
  }
}
