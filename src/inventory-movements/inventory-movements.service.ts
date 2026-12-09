// src/inventory-movements/inventory-movements.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateScheduleDto } from './dto/create-inventory-movement.dto';

@Injectable()
export class InventoryMovementsService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateScheduleDto) {
    return this.prisma.schedule.create({
      data: {
        employeeId: dto.empleadoId,
        dayOfWeek: dto.diaSemana,
        startTime: dto.horaInicio,
        endTime: dto.horaFin,
      },
    });
  }

  findByEmployee(empleadoId: string) {
    return this.prisma.schedule.findMany({ where: { employeeId: empleadoId } });
  }
}