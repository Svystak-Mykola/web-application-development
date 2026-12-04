import { Body, Controller, Delete, Get, HttpCode, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import { AutoPartsService } from './auto.parts.service';
import { CreateAutoPartDto } from './dto/create.auto.part.dto';
import { UpdateAutoPartDto } from './dto/update.auto.part.dto';

@Controller('auto-parts')
export class AutoPartsController {
  constructor(private readonly parts: AutoPartsService) {}

  @Get()
  findAll() { return this.parts.findAll(); }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) { return this.parts.findOne(id); }

  @Post()
  create(@Body() dto: CreateAutoPartDto) { return this.parts.create(dto); }

  @Patch(':id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateAutoPartDto) {
    return this.parts.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Param('id', ParseUUIDPipe) id: string) { await this.parts.remove(id); }
}
