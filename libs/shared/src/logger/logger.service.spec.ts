import { Test, TestingModule } from '@nestjs/testing';
import { LoggerService } from './logger.service';

describe('LoggerService', () => {
  let service: LoggerService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LoggerService],
    }).compile();

    service = await module.resolve<LoggerService>(LoggerService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should set context', () => {
    service.setContext('TestContext');
    expect(service['context']).toBe('TestContext');
  });

  it('should log info message', () => {
    const spy = jest.spyOn(service['logger'], 'info');
    service.log('Test message');
    expect(spy).toHaveBeenCalled();
  });

  it('should log error message', () => {
    const spy = jest.spyOn(service['logger'], 'error');
    service.error('Test error', 'Stack trace');
    expect(spy).toHaveBeenCalled();
  });
});
