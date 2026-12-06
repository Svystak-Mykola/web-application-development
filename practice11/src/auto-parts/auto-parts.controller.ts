import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { Controller, Get, Post, Patch, Delete, Body, Param, Query, ParseUUIDPipe, HttpCode } from '@nestjs/common';
import { AutoPartsService } from './auto-parts.service';
import { CreateAutoPartDto, CreateCarModelDto, UpdateAutoPartDto } from './create-auto-part.dto';
import { Public, Roles } from '../auth/auth.decorators';
import { Role } from '../users/user.entity';
@ApiTags('Автозапчастини та вузли')
@Controller('auto-parts')
export class AutoPartsController {
  constructor(private service: AutoPartsService) {}
  @ApiOperation({ summary: 'Створити запчастину' })
  @ApiBearerAuth()
  @ApiResponse({ status: 201, description: 'Створено' })
  @ApiResponse({ status: 400, description: 'Некоректні дані' })
  @ApiResponse({ status: 401, description: 'Не авторизовано' })
  @ApiResponse({ status: 403, description: 'Недостатньо прав' })
  @ApiResponse({ status: 404, description: 'Не знайдено' })
  @Roles(Role.ADMIN, Role.MECHANIC) @Post() create(@Body() dto: CreateAutoPartDto) { return this.service.create(dto); }
  @ApiOperation({ summary: 'Отримати каталог' })
  @ApiQuery({ name: 'specification', required: false })
  @ApiQuery({ name: 'carModel', required: false })
  @ApiResponse({ status: 200, description: 'Успішно' })
  @Public() @Get() findAll(@Query('specification') specification?: string, @Query('carModel') carModel?: string) { return this.service.findAll(specification, carModel); }
  @ApiOperation({ summary: 'Знайти запчастину' })
  @ApiResponse({ status: 200, description: 'Успішно' })
  @ApiResponse({ status: 400, description: 'Некоректні дані' })
  @ApiResponse({ status: 404, description: 'Не знайдено' })
  @Public() @Get(':id') findOne(@Param('id', ParseUUIDPipe) id: string) { return this.service.findOne(id); }
  @ApiOperation({ summary: 'Оновити запчастину' })
  @ApiBearerAuth()
  @ApiResponse({ status: 200, description: 'Успішно' })
  @ApiResponse({ status: 400, description: 'Некоректні дані' })
  @ApiResponse({ status: 401, description: 'Не авторизовано' })
  @ApiResponse({ status: 403, description: 'Недостатньо прав' })
  @ApiResponse({ status: 404, description: 'Не знайдено' })
  @Roles(Role.ADMIN, Role.MECHANIC) @Patch(':id') update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateAutoPartDto) { return this.service.update(id, dto); }
  @ApiOperation({ summary: 'Видалити запчастину' })
  @ApiBearerAuth()
  @ApiResponse({ status: 204, description: 'Видалено' })
  @ApiResponse({ status: 400, description: 'Некоректні дані' })
  @ApiResponse({ status: 401, description: 'Не авторизовано' })
  @ApiResponse({ status: 403, description: 'Недостатньо прав' })
  @ApiResponse({ status: 404, description: 'Не знайдено' })
  @Roles(Role.ADMIN, Role.MECHANIC) @Delete(':id') @HttpCode(204) remove(@Param('id', ParseUUIDPipe) id: string) { return this.service.remove(id); }
}
@ApiTags('Моделі автомобілів')
@Controller('car-models')
export class CarModelsController {
  constructor(private service: AutoPartsService) {}
  @ApiOperation({ summary: 'Створити модель' })
  @ApiBearerAuth()
  @ApiResponse({ status: 201, description: 'Створено' })
  @ApiResponse({ status: 400, description: 'Некоректні дані' })
  @ApiResponse({ status: 401, description: 'Не авторизовано' })
  @ApiResponse({ status: 403, description: 'Недостатньо прав' })
  @Roles(Role.ADMIN, Role.MECHANIC) @Post() create(@Body() dto: CreateCarModelDto) { return this.service.createModel(dto); }
  @ApiOperation({ summary: 'Отримати моделі' })
  @ApiResponse({ status: 200, description: 'Успішно' })
  @Public() @Get() findAll() { return this.service.findModels(); }
}
