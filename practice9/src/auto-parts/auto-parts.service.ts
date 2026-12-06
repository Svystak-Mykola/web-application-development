import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AutoPartEntity } from './entities/auto-part.entity';
import { CarModelEntity } from './entities/car-model.entity';
import { SpecificationEntity } from './entities/specification.entity';
import { CreateAutoPartDto, CreateCarModelDto, UpdateAutoPartDto } from './create-auto-part.dto';
@Injectable()
export class AutoPartsService {
  constructor(@InjectRepository(AutoPartEntity) private parts: Repository<AutoPartEntity>, @InjectRepository(CarModelEntity) private models: Repository<CarModelEntity>, @InjectRepository(SpecificationEntity) private specs: Repository<SpecificationEntity>) {}
  createModel(dto: CreateCarModelDto) { return this.models.save(this.models.create(dto)); }
  findModels() { return this.models.find(); }
  async create(dto: CreateAutoPartDto) {
    const carModel = await this.models.findOneBy({ id: dto.carModelId });
    if (!carModel) throw new NotFoundException('Car model not found');
    const specifications: SpecificationEntity[] = [];
    for (const name of dto.specifications ?? []) {
      specifications.push(await this.specs.findOneBy({ name }) ?? this.specs.create({ name }));
    }
    const part = this.parts.create({ title: dto.title, price: dto.price.toFixed(2), oemCode: dto.oemCode, condition: dto.condition, carBrand: dto.carBrand, carModel, specifications });
    return this.findOne((await this.parts.save(part)).id);
  }
  async findOne(id: string) {
    const part = await this.parts.findOne({ where: { id }, relations: ['carModel', 'specifications'] });
    if (!part) throw new NotFoundException('Auto part not found');
    return part;
  }
  findAll(specification?: string, carModel?: string) {
    const query = this.parts.createQueryBuilder('part').leftJoinAndSelect('part.carModel', 'model');
    if (specification) {
      query.innerJoinAndSelect('part.specifications', 'spec').where('(spec.name = :name OR CAST(spec.id AS text) = :name)', { name: specification });
    } else query.leftJoinAndSelect('part.specifications', 'spec');
    if (carModel) query.andWhere('model.name = :model OR CAST(model.id AS text) = :model', { model: carModel });
    return query.getMany();
  }
  async update(id: string, dto: UpdateAutoPartDto) {
    const part = await this.findOne(id);
    if (dto.carModelId !== undefined) {
      const model = await this.models.findOneBy({ id: dto.carModelId });
      if (!model) throw new NotFoundException('Car model not found');
      part.carModel = model;
    }
    if (dto.specifications !== undefined) {
      part.specifications = [];
      for (const name of dto.specifications) part.specifications.push(await this.specs.findOneBy({ name }) ?? this.specs.create({ name }));
    }
    if (dto.title !== undefined) part.title = dto.title;
    if (dto.price !== undefined) part.price = dto.price.toFixed(2);
    if (dto.oemCode !== undefined) part.oemCode = dto.oemCode;
    if (dto.condition !== undefined) part.condition = dto.condition;
    if (dto.carBrand !== undefined) part.carBrand = dto.carBrand;
    await this.parts.save(part);
    return this.findOne(id);
  }
  async remove(id: string) {
    const result = await this.parts.delete(id);
    if (!result.affected) throw new NotFoundException('Auto part not found');
  }
}
