import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { validate } from 'class-validator';
import { AutoPartsService } from './auto-parts.service';
import { AutoPartEntity, PartCondition } from './entities/auto-part.entity';
import { CarModelEntity } from './entities/car-model.entity';
import { SpecificationEntity } from './entities/specification.entity';
import { CreateAutoPartDto } from './create-auto-part.dto';

describe('AutoPartsService', () => {
  let service: AutoPartsService;
  const model = { id: '144f1916-b931-4a70-a7fa-96d0c7c6a74c', name: 'Volkswagen Golf VII' };
  const dto = { title: 'Гальмівні колодки', price: 1850, oemCode: '5Q0698151', condition: PartCondition.NEW, carBrand: 'Volkswagen', carModelId: model.id, specifications: ['Brake system'] };
  const part = { id: 'part-1', title: dto.title, price: '1850.00', oemCode: dto.oemCode, condition: dto.condition, carBrand: dto.carBrand, carModel: model, specifications: [{ name: 'Brake system' }] };
  const query = { leftJoinAndSelect: jest.fn().mockReturnThis(), innerJoinAndSelect: jest.fn().mockReturnThis(), where: jest.fn().mockReturnThis(), andWhere: jest.fn().mockReturnThis(), getMany: jest.fn() };
  const parts = { create: jest.fn(), save: jest.fn(), findOne: jest.fn(), delete: jest.fn(), createQueryBuilder: jest.fn().mockReturnValue(query) };
  const models = { findOneBy: jest.fn(), create: jest.fn(), save: jest.fn(), find: jest.fn() };
  const specs = { findOneBy: jest.fn(), create: jest.fn() };
  beforeEach(async () => {
    jest.clearAllMocks();
    parts.create.mockReturnValue(part); parts.save.mockResolvedValue(part); parts.findOne.mockResolvedValue(part); parts.delete.mockResolvedValue({ affected: 1 });
    models.findOneBy.mockResolvedValue(model); specs.findOneBy.mockResolvedValue(null); specs.create.mockReturnValue(part.specifications[0]);
    const module = await Test.createTestingModule({ providers: [AutoPartsService, { provide: getRepositoryToken(AutoPartEntity), useValue: parts }, { provide: getRepositoryToken(CarModelEntity), useValue: models }, { provide: getRepositoryToken(SpecificationEntity), useValue: specs }] }).compile();
    service = module.get(AutoPartsService);
  });
  it('повинен успішно створити запчастину', async () => { expect(await service.create(dto)).toEqual(part); expect(parts.save).toHaveBeenCalledWith(part); });
  it('повинен знайти запчастину за ID', async () => { expect(await service.findOne(part.id)).toEqual(part); });
  it('повинен викидати NotFoundException для відсутньої запчастини', async () => { parts.findOne.mockResolvedValue(null); await expect(service.findOne('missing')).rejects.toThrow(NotFoundException); });
  it('повинен відхиляти відсутню модель', async () => { models.findOneBy.mockResolvedValue(null); await expect(service.create(dto)).rejects.toThrow(NotFoundException); });
  it('повинен фільтрувати каталог', async () => { query.getMany.mockResolvedValue([part]); expect(await service.findAll('Brake system', model.name)).toEqual([part]); expect(query.where).toHaveBeenCalled(); expect(query.andWhere).toHaveBeenCalled(); });
  it('повинен повертати каталог без фільтрів', async () => { query.getMany.mockResolvedValue([part]); expect(await service.findAll()).toEqual([part]); });
  it('повинен оновлювати ціну', async () => { const updated = { ...part }; parts.findOne.mockResolvedValue(updated); await service.update(part.id, { price: 2000 }); expect(parts.save).toHaveBeenCalledWith(expect.objectContaining({ price: '2000.00' })); });
  it('повинен видаляти запчастину', async () => { await service.remove(part.id); expect(parts.delete).toHaveBeenCalledWith(part.id); });
  it('повинен відхиляти видалення відсутнього запису', async () => { parts.delete.mockResolvedValue({ affected: 0 }); await expect(service.remove('missing')).rejects.toThrow(NotFoundException); });
  it('повинен відхиляти короткий OEM-код', async () => { const errors = await validate(Object.assign(new CreateAutoPartDto(), { ...dto, oemCode: '12' })); expect(errors.some(error => error.property === 'oemCode' && error.constraints?.minLength)).toBe(true); });
});
