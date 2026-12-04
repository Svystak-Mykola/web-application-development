import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DataSource } from 'typeorm';
import { AppModule } from './app.module';
import { TrimPipe } from './common/pipes/trim.pipe';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new TrimPipe(), new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
  const database = app.get(DataSource);
  if (database.isInitialized) Logger.log('PostgreSQL connection established', 'Database');
  const port = Number(process.env.PORT || 3000);
  await app.listen(port, '127.0.0.1');
  Logger.log(`API listening at http://127.0.0.1:${port}/auto-parts`, 'Bootstrap');
}
bootstrap();
