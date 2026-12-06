import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AutoPartEntity } from './entities/auto-part.entity';
import { CarModelEntity } from './entities/car-model.entity';
import { SpecificationEntity } from './entities/specification.entity';
import { AutoPartsService } from './auto-parts.service';
import { AutoPartsController, CarModelsController } from './auto-parts.controller';
@Module({ imports: [TypeOrmModule.forFeature([AutoPartEntity, CarModelEntity, SpecificationEntity])], providers: [AutoPartsService], controllers: [AutoPartsController, CarModelsController] })
export class AutoPartsModule {}
