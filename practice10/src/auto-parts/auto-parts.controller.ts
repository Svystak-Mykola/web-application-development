import { Controller, Get, Post, Patch, Delete, Body, Param, Query, ParseUUIDPipe, HttpCode } from '@nestjs/common';
import { AutoPartsService } from './auto-parts.service';
import { CreateAutoPartDto, CreateCarModelDto, UpdateAutoPartDto } from './create-auto-part.dto';
import { Public, Roles } from '../auth/auth.decorators';
import { Role } from '../users/user.entity';
@Controller('auto-parts')
export class AutoPartsController {
  constructor(private service: AutoPartsService) {}
  @Roles(Role.ADMIN, Role.MECHANIC) @Post() create(@Body() dto: CreateAutoPartDto) { return this.service.create(dto); }
  @Public() @Get() findAll(@Query('specification') specification?: string, @Query('carModel') carModel?: string) { return this.service.findAll(specification, carModel); }
  @Public() @Get(':id') findOne(@Param('id', ParseUUIDPipe) id: string) { return this.service.findOne(id); }
  @Roles(Role.ADMIN, Role.MECHANIC) @Patch(':id') update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateAutoPartDto) { return this.service.update(id, dto); }
  @Roles(Role.ADMIN, Role.MECHANIC) @Delete(':id') @HttpCode(204) remove(@Param('id', ParseUUIDPipe) id: string) { return this.service.remove(id); }
}
@Controller('car-models')
export class CarModelsController {
  constructor(private service: AutoPartsService) {}
  @Roles(Role.ADMIN, Role.MECHANIC) @Post() create(@Body() dto: CreateCarModelDto) { return this.service.createModel(dto); }
  @Public() @Get() findAll() { return this.service.findModels(); }
}
