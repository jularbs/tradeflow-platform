import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { MetricsService } from '../metrics/metrics.service';

@Injectable()
export class MetricsInterceptor implements NestInterceptor {
  constructor(private readonly metricsService: MetricsService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest();
    const { method, route } = request;
    const startTime = Date.now();

    return next.handle().pipe(
      tap({
        next: () => {
          const duration = (Date.now() - startTime) / 1000;
          const response = context.switchToHttp().getResponse();
          this.metricsService.recordHttpRequest(
            method,
            route?.path || request.url,
            response.statusCode,
            duration,
          );
        },
        error: (error: Error) => {
          const duration = (Date.now() - startTime) / 1000;
          const response = context.switchToHttp().getResponse();
          this.metricsService.recordHttpRequest(
            method,
            route?.path || request.url,
            response.statusCode || 500,
            duration,
          );
          this.metricsService.recordHttpError(method, route?.path || request.url, error.name);
        },
      }),
    );
  }
}
