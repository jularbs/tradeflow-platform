import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { DataSource, DataSourceOptions } from 'typeorm';

export interface DatabaseConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
}

export function createDatabaseConfig(
  config: DatabaseConfig,
  entities: string[],
): TypeOrmModuleOptions {
  return {
    type: 'postgres',
    host: config.host,
    port: config.port,
    username: config.username,
    password: config.password,
    database: config.database,
    entities,
    synchronize: false, // Always use migrations in production
    logging: process.env.NODE_ENV === 'development' ? ['query', 'error'] : ['error'],
    logger: 'advanced-console',
    maxQueryExecutionTime: 1000, // Log slow queries
    poolSize: 10,
    extra: {
      max: 10,
      connectionTimeoutMillis: 5000,
      idleTimeoutMillis: 30000,
    },
    subscribers: [],
    migrations: ['dist/migrations/*.js'],
    migrationsRun: false, // Run migrations manually
    migrationsTableName: 'migrations',
  };
}

export function createDataSourceConfig(
  config: DatabaseConfig,
  entities: string[],
  migrations: string[],
): DataSourceOptions {
  return {
    type: 'postgres',
    host: config.host,
    port: config.port,
    username: config.username,
    password: config.password,
    database: config.database,
    entities,
    migrations,
    synchronize: false,
    logging: ['error', 'migration', 'schema'],
  };
}

// Helper to create TypeORM DataSource for migrations
export function createMigrationDataSource(
  config: DatabaseConfig,
  entities: string[],
  migrations: string[],
): DataSource {
  return new DataSource(createDataSourceConfig(config, entities, migrations));
}
