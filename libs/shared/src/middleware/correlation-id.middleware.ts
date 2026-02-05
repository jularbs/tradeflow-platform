import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { LoggerService } from '../logger/logger.service';

@Injectable()
export class CorrelationMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction): void {
    const correlationId = req.headers['x-correlation-id'] || uuidv4();
    const userId = req.headers['x-user-id'] || 'undefined';

    res.setHeader('x-correlation-id', correlationId);

    LoggerService.runWithContext(
      {
        correlationId: correlationId as string,
        userId: userId as string,
        service: process.env.SERVICE_NAME || 'tradeflow-platform',
        method: req.method,
        path: req.path,
      },
      () => {
        next();
      },
    );
  }
}
