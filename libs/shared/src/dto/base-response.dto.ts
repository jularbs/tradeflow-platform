export class BaseResponseDto<T> {
  success: boolean;
  data?: T;
  message?: string;
  timestamp: string;
  correlationId?: string;

  constructor(data?: T, message?: string, correlationId?: string) {
    this.success = true;
    this.data = data;
    this.message = message;
    this.timestamp = new Date().toISOString();
    this.correlationId = correlationId;
  }
}

export class ErrorResponseDto {
  success: boolean;
  error: {
    code: string | number;
    message: string;
    details?: Record<string, unknown>;
  };
  timestamp: string;
  correlationId?: string;

  constructor(
    code: string | number,
    message: string,
    details?: Record<string, unknown>,
    correlationId?: string,
  ) {
    this.success = false;
    this.error = {
      code,
      message,
      details,
    };
    this.timestamp = new Date().toISOString();
    this.correlationId = correlationId;
  }
}
