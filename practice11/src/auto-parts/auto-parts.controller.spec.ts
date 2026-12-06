import { Test } from '@nestjs/testing';
import { AutoPartsController, CarModelsController } from './auto-parts.controller';
import { AutoPartsService } from './auto-parts.service';
import { PartCondition } from './entities/auto-part.entity';

describe('AutoPartsController', () => {
  let controller: AutoPartsController;
  let models: CarModelsController;
  const dto = { title: 'Гальмівні колодки', price: 1850, oemCode: '5Q0698151', condition: PartCondition.NEW, carBrand: 'Volkswagen', carModelId: '144f1916-b931-4a70-a7fa-96d0c7c6a74c' };
  const part = { id: 'part-1', ...dto };
  const service = { create: jest.fn(), findAll: jest.fn(), findOne: jest.fn(), update: jest.fn(), remove: jest.fn(), createModel: jest.fn(), findModels: jest.fn() };
  beforeEach(async () => {
    jest.clearAllMocks();
    const module = await Test.createTestingModule({ controllers: [AutoPartsController, CarModelsController], providers: [{ provide: AutoPartsService, useValue: service }] }).compile();
    controller = module.get(AutoPartsController); models = module.get(CarModelsController);
  });
  it('повинен викликати create', async () => { service.create.mockResolvedValue(part); expect(await controller.create(dto)).toEqual(part); expect(service.create).toHaveBeenCalledWith(dto); });
  it('повинен викликати findAll', async () => { service.findAll.mockResolvedValue([part]); expect(await controller.findAll('Brake system', 'Volkswagen')).toEqual([part]); expect(service.findAll).toHaveBeenCalledWith('Brake system', 'Volkswagen'); });
  it('повинен викликати findOne', async () => { service.findOne.mockResolvedValue(part); expect(await controller.findOne(part.id)).toEqual(part); expect(service.findOne).toHaveBeenCalledWith(part.id); });
  it('повинен викликати update', async () => { await controller.update(part.id, { price: 2000 }); expect(service.update).toHaveBeenCalledWith(part.id, { price: 2000 }); });
  it('повинен викликати remove', async () => { await controller.remove(part.id); expect(service.remove).toHaveBeenCalledWith(part.id); });
  it('повинен створювати модель', async () => { await models.create({ name: 'Volkswagen Golf VII' }); expect(service.createModel).toHaveBeenCalledWith({ name: 'Volkswagen Golf VII' }); });
  it('повинен повертати моделі', async () => { service.findModels.mockResolvedValue([]); expect(await models.findAll()).toEqual([]); expect(service.findModels).toHaveBeenCalled(); });
});
