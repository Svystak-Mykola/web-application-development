import { NotificationsModule } from './notifications/notifications.module';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseOptions } from './database/data-source';
import { AutoPartsModule } from './auto-parts/auto-parts.module';
import { AuthModule } from "./auth/auth.module";
@Module({ imports: [TypeOrmModule.forRoot(databaseOptions), AutoPartsModule, AuthModule, NotificationsModule] })
export class AppModule {}
