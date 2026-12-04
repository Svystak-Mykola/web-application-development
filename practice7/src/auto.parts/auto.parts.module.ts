import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AutoPartEntity } from './entities/auto.part.entity';
import { AutoPartsController } from './auto.parts.controller';
import { AutoPartsService } from './auto.parts.service';

@Module({
  imports: [TypeOrmModule.forFeature([AutoPartEntity])],
  controllers: [AutoPartsController],
  providers: [AutoPartsService],
})
export class AutoPartsModule {}
