import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector:Reflector){}
  canActivate(
    context: ExecutionContext,
  ): boolean{
    const requiredRole=this.reflector.get<string[]>('roles', context.getHandler());
    if(!requiredRole) {
    return true;
    }
    const request=context.switchToHttp().getRequest();
    const log=request.log ///extract from jwt

    return requiredRole.includes(log.role);
  }
}
