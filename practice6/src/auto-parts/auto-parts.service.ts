import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { AutoPart } from './auto-part.model';
import { CreateAutoPartDto, PartCondition } from './dto/create-auto-part.dto';
import { UpdateAutoPartDto } from './dto/update-auto-part.dto';

@Injectable()
export class AutoPartsService {
  private readonly parts: AutoPart[] = [
    { id: '1', title: 'Oil filter', price: 420, oemCode: 'OF123456', condition: PartCondition.NEW, carBrand: 'Toyota' },
    { id: '2', title: 'Alternator', price: 3200, oemCode: 'ALT98765', condition: PartCondition.REFURBISHED, carBrand: 'Ford' },
    { id: '3', title: 'Brake pads', price: 950, oemCode: 'BP456789', condition: PartCondition.NEW, carBrand: 'Volkswagen' },
  ];

  findAll() { return this.parts; }

  findOne(id: string) {
    const part = this.parts.find(item => item.id === id);
    if (!part) throw new NotFoundException('Auto part not found');
    return part;
  }

  create(dto: CreateAutoPartDto) {
    const part = { ...dto, id: randomUUID() };
    this.parts.push(part);
    return part;
  }

  update(id: string, dto: UpdateAutoPartDto) {
    const part = this.findOne(id);
    Object.assign(part, Object.fromEntries(Object.entries(dto).filter(([, value]) => value != null)));
    return part;
  }

  remove(id: string) {
    this.findOne(id);
    this.parts.splice(this.parts.findIndex(item => item.id === id), 1);
  }
}
