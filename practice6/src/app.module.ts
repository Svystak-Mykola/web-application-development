import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { AutoPartsModule } from './auto-parts/auto-parts.module';
import { HttpLoggingMiddleware } from './common/middleware/http-logger.middleware';

@Module({ imports: [AutoPartsModule] })
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(HttpLoggingMiddleware).forRoutes('{*path}');
  }
}
