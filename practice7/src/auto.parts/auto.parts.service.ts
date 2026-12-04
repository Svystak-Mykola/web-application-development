import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AutoPartEntity } from './entities/auto.part.entity';
import { CreateAutoPartDto } from './dto/create.auto.part.dto';
import { UpdateAutoPartDto } from './dto/update.auto.part.dto';

@Injectable()
export class AutoPartsService {
  constructor(@InjectRepository(AutoPartEntity) private readonly parts: Repository<AutoPartEntity>) {}

  async create(dto: CreateAutoPartDto): Promise<AutoPartEntity> {
    const part = this.parts.create({ ...dto, price: dto.price.toFixed(2) });
    return this.parts.save(part);
  }

  findAll(): Promise<AutoPartEntity[]> {
    return this.parts.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<AutoPartEntity> {
    const part = await this.parts.findOneBy({ id });
    if (!part) throw new NotFoundException(`Auto part ${id} not found`);
    return part;
  }

  async update(id: string, dto: UpdateAutoPartDto): Promise<AutoPartEntity> {
    const part = await this.findOne(id);
    const { price, ...fields } = dto;
    this.parts.merge(part, fields);
    if (price !== undefined) part.price = price.toFixed(2);
    return this.parts.save(part);
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    await this.parts.delete(id);
  }
}
