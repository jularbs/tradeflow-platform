import { Injectable, LoggerService as NestLoggerService, Scope } from '@nestjs/common';
import * as winston from 'winston';
import { AsyncLocalStorage } from 'async_hooks';

interface LogContext {
  correlationId?: string;
  requestId?: string;
  userId?: string;
  [key: string]: unknown;
}

@Injectable({ scope: Scope.TRANSIENT })
export class LoggerService implements NestLoggerService {
  private logger: winston.Logger;
  private context?: string;
  private static asyncLocalStorage = new AsyncLocalStorage<LogContext>();

  constructor() {
    this.logger = winston.createLogger({
      level: process.env.LOG_LEVEL || 'info',
      format: winston.format.combine(
        winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        winston.format.errors({ stack: true }),
        winston.format.splat(),
        winston.format.json(),
      ),
      defaultMeta: {
        service: process.env.SERVICE_NAME || 'tradeflow-platform',
        environment: process.env.NODE_ENV || 'development',
      },
      transports: [
        new winston.transports.Console({
          format: winston.format.combine(
            winston.format.colorize(),
            winston.format.printf(({ level, message, timestamp, context, ...meta }) => {
              const correlationId = meta.correlationId || 'N/A';
              const userId = meta.userId || 'Anonymous';
              return `${timestamp} [${level}] [${context || 'Application'}] [${correlationId}] [${userId}] : ${message} ${
                Object.keys(meta).length > 2 ? JSON.stringify(meta) : ''
              }`;
            }),
          ),
        }),
      ],
      ...(process.env.NODE_ENV === 'production'
        ? [
            new winston.transports.File({
              filename: 'logs/error.log',
              level: 'error',
              maxsize: 5242880, // 5MB
              maxFiles: 5,
            }),
            new winston.transports.File({
              filename: 'logs/combined.log',
              maxsize: 5242880, // 5MB
              maxFiles: 5,
            }),
          ]
        : []),
    });
  }

  setContext(context: string) {
    this.context = context;
  }

  static getStore(): LogContext | undefined {
    return this.asyncLocalStorage.getStore();
  }

  static runWithContext<T>(context: LogContext, callback: () => T): T {
    return this.asyncLocalStorage.run(context, callback);
  }

  private getMetadata(): LogContext {
    const store = LoggerService.getStore() || {};
    return {
      context: this.context,
      ...store,
    };
  }

  log(message: string, context?: string): void {
    this.logger.info(message, { context: context || this.context, ...this.getMetadata() });
  }

  error(message: string, trace?: string, context?: string): void {
    this.logger.error(message, {
      context: context || this.context,
      trace,
      ...this.getMetadata(),
    });
  }

  warn(message: string, context?: string): void {
    this.logger.warn(message, { context: context || this.context, ...this.getMetadata() });
  }

  debug(message: string, context?: string): void {
    this.logger.debug(message, { context: context || this.context, ...this.getMetadata() });
  }

  verbose(message: string, context?: string): void {
    this.logger.verbose(message, { context: context || this.context, ...this.getMetadata() });
  }

  // Structured logging methods
  logInfo(message: string, meta?: Record<string, unknown>): void {
    this.logger.info(message, { ...this.getMetadata(), ...meta });
  }

  logError(message: string, error?: Error, meta?: Record<string, unknown>): void {
    this.logger.error(message, {
      ...this.getMetadata(),
      ...meta,
      error: error
        ? {
            name: error.name,
            message: error.message,
            stack: error.stack,
          }
        : undefined,
    });
  }

  logWarn(message: string, meta?: Record<string, unknown>): void {
    this.logger.warn(message, { ...this.getMetadata(), ...meta });
  }

  logDebug(message: string, meta?: Record<string, unknown>): void {
    this.logger.debug(message, { ...this.getMetadata(), ...meta });
  }

  // Business event logging
  logBusinessEvent(
    eventType: string,
    eventData: Record<string, unknown>,
    meta?: Record<string, unknown>,
  ): void {
    this.logger.info(`Business Event: ${eventType}`, {
      eventType,
      eventData,
      ...this.getMetadata(),
      ...meta,
    });
  }

  // Audit logging
  logAudit(
    action: string,
    resource: string,
    resourceId: string,
    meta?: Record<string, unknown>,
  ): void {
    this.logger.info('Audit Log', {
      auditAction: action,
      auditResource: resource,
      auditResourceId: resourceId,
      ...this.getMetadata(),
      ...meta,
    });
  }
}
