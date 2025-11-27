import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from '@nestjs/common';
import { timestamp } from 'rxjs';

@Catch()
export class HttpExceptionFilter<T> implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx=host.switchToHttp();
    const request=ctx.getRequest();
    const response=ctx.getResponse();

    const status=
    exception instanceof HttpException
    ?exception .getStatus()
    :500;

    const message=
    exception instanceof HttpException
    ?exception.getResponse()
    :"internal server error";

    response.status(status).json({
      success:false,
      statusCode:status,
      path:request.url,
      timestamp:new Date().toISOString(),
      error:message,
    })
  }
}
