import { HttpException, HttpStatus } from '@nestjs/common';
import { error } from 'console';

export enum BusinessErrorCode {
  //User Management Errors
  USER_NOT_FOUND = 1000,
  USER_ALREADY_EXISTS = 1001,
  INVALID_CREDENTIALS = 1002,
  USER_NOT_VERIFIED = 1003,

  //Trading Errors
  INSUFFICIENT_FUNDS = 2000,
  INVALID_ORDER = 2001,
  ORDER_NOT_FOUND = 2002,
  MARKET_CLOSED = 2003,
  INVALID_SYMBOL = 2004,

  //Portfolio Errors
  PORTFOLIO_NOT_FOUND = 3000,
  INSUFFICIENT_HOLDINGS = 3001,

  //General Errors
  RESOURCE_NOT_FOUND = 9000,
  UNAUTHORIZED = 9001,
  FORBIDDEN = 9002,
  VALIDATION_ERROR = 9003,
}

export class BusinessException extends HttpException {
  constructor(
    public readonly errorCode: BusinessErrorCode,
    message: string,
    public readonly details?: Record<string, unknown>,
    statusCode: HttpStatus = HttpStatus.BAD_REQUEST,
  ) {
    super(
      {
        errorCode,
        message,
        details,
      },
      statusCode,
    );
  }
}
