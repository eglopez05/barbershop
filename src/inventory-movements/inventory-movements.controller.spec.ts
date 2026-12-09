// src/inventory-movements/inventory-movements.controller.ts
import { Test, TestingModule } from '@nestjs/testing';
import { InventoryMovementsService } from './inventory-movements.service';
import { InventoryMovementsController } from './inventory-movements.controller';

describe('InventoryMovementsController', () => {
  let controller: InventoryMovementsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [InventoryMovementsController],
      providers: [
        {
          provide: InventoryMovementsService,
          useValue: { create: jest.fn(), findByEmployee: jest.fn() },
        },
      ],
    }).compile();

    controller = module.get<InventoryMovementsController>(InventoryMovementsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});