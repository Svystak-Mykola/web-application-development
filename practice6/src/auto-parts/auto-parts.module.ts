import { Module } from '@nestjs/common';
import { AutoPartsController } from './auto-parts.controller';
import { AutoPartsService } from './auto-parts.service';

@Module({ controllers: [AutoPartsController], providers: [AutoPartsService] })
export class AutoPartsModule {}
