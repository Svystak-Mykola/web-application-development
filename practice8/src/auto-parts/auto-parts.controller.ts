import { Controller, Get, Post, Delete, Body, Param, Query, ParseUUIDPipe, HttpCode } from '@nestjs/common';
import { AutoPartsService } from './auto-parts.service';
import { CreateAutoPartDto, CreateCarModelDto } from './create-auto-part.dto';
@Controller('auto-parts')
export class AutoPartsController {
  constructor(private service: AutoPartsService) {}
  @Post() create(@Body() dto: CreateAutoPartDto) { return this.service.create(dto); }
  @Get() findAll(@Query('specification') specification?: string) { return this.service.findAll(specification); }
  @Get(':id') findOne(@Param('id', ParseUUIDPipe) id: string) { return this.service.findOne(id); }
  @Delete(':id') @HttpCode(204) remove(@Param('id', ParseUUIDPipe) id: string) { return this.service.remove(id); }
}
@Controller('car-models')
export class CarModelsController {
  constructor(private service: AutoPartsService) {}
  @Post() create(@Body() dto: CreateCarModelDto) { return this.service.createModel(dto); }
  @Get() findAll() { return this.service.findModels(); }
}
