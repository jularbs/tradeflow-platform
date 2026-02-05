# @tradeflow/shared

Shared utilities and common functionality for all tradeflow microservices.

## Features

- **Logger Service**: Structured logging with correlation IDs
- **Exception Filters**: Standardized error handling
- **DTOs**: Common data transfer objects (pagination, responses)
- **Decorators**: Custom parameter decorators (@CurrentUser)
- **Health Checks**: Terminus health check module
- **Metrics**: Prometheus metrics collection

## Usage

### Logger

```typescript
import { LoggerService } from '@tradeflow/shared';

@Injectable()
export class MyService {
  constructor(private readonly logger: LoggerService) {
    this.logger.setContext('MyService');
  }

  doSomething(): void {
    this.logger.log('Doing something');
    this.logger.logInfo('Structured log', { key: 'value' });
  }
}
```

### Exception Handling

```typescript
import { BusinessException, BusinessErrorCode } from '@tradeflow/shared';

throw new BusinessException(BusinessErrorCode.USER_NOT_FOUND, 'User with given ID does not exist', {
  userId: '123',
});
```

### Pagination

```typescript
import { PaginationDto, createPaginatedResponse } from '@tradeflow/shared';

async findAll(pagination: PaginationDto) {
  const [data, total] = await this.repository.findAndCount({
    skip: pagination.skip,
    take: pagination.limit,
  });

  return createPaginatedResponse(data, total, pagination.page, pagination.limit);
}
```
