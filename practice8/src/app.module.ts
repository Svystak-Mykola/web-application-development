import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseOptions } from './database/data-source';
import { AutoPartsModule } from './auto-parts/auto-parts.module';
@Module({ imports: [TypeOrmModule.forRoot(databaseOptions), AutoPartsModule] })
export class AppModule {}
