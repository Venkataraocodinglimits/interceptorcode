import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor } from '@nestjs/common';
import { error } from 'console';
import { catchError, Observable, tap, throwError } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(LoggingInterceptor.name);
  intercept(context: ExecutionContext, next: CallHandler){
    const request=context.switchToHttp().getRequest();
   const now =Date.now();
   return next.handle().pipe(
    tap(()=>{
      this.logger.log(`success:${request.method} ${request.url}-${Date.now()-now}`)
    }),
    catchError((error)=>{
      this.logger.log(`error:${request.method}${request.url}-${error.message}-${Date.now()-now}`);
      return throwError(()=>error);
    })
   )
  }
}
