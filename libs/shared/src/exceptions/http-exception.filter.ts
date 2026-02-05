import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';
import { LoggerService } from '../logger/logger.service';
import { Request, Response } from 'express';

interface ErrorResponse {
  statusCode: number;
  timestamp: string;
  path: string;
  method: string;
  error?: string;
  correlationId?: string;
  validationErrors?: unknown;
}

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  constructor(private readonly logger: LoggerService) {
    this.logger.setContext('AllExceptionsFilter');
  }

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();

    const status =
      exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      exception instanceof HttpException ? exception.message : 'Internal server error';

    const exceptionResponse = exception instanceof HttpException ? exception.getResponse() : null;

    const errorResponse: ErrorResponse = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      error: message,
      correlationId: request.headers['x-correlation-id'] as string,
    };

    // Include validation errors if present
    if (
      exceptionResponse &&
      typeof exceptionResponse === 'object' &&
      'message' in exceptionResponse
    ) {
      errorResponse.validationErrors = (exceptionResponse as { message: unknown }).message;
    }

    // Log error with appropriate level
    if (status >= 500) {
      this.logger.logError(
        `Server Error: ${message}`,
        exception instanceof Error ? exception : undefined,
        {
          statusCode: status,
          path: request.url,
          method: request.method,
        },
      );
    } else if (status >= 400) {
      this.logger.logWarn(`Client Error: ${message}`, {
        statusCode: status,
        path: request.url,
        method: request.method,
      });
    }

    response.status(status).json(errorResponse);
  }
}
