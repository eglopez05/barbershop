// src/inventory-movements/inventory-movements.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateScheduleDto } from './dto/create-inventory-movement.dto';
import { UpdateInventoryMovementDto } from './dto/update-inventory-movement.dto';

@Injectable()
export class InventoryMovementsService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateScheduleDto) {
    const { empleadoId, diaSemana, horaInicio, horaFin } = dto;
    return this.prisma.schedule.create({
      data: {
        employeeId: empleadoId,
        dayOfWeek: diaSemana,
        startTime: horaInicio,
        endTime: horaFin,
      },
    });
  }

  findByEmployee(empleadoId: string) {
    return this.prisma.schedule.findMany({ where: { employeeId: empleadoId } });
  }

  async findOne(id: string) {
    const schedule = await this.prisma.schedule.findUnique({ where: { id } });
    if (!schedule) throw new NotFoundException('Horario no encontrado');
    return schedule;
  }

  async update(id: string, dto: UpdateInventoryMovementDto) {
    const { empleadoId, diaSemana, horaInicio, horaFin } = dto;
    await this.findOne(id);
    return this.prisma.schedule.update({
      where: { id },
      data: {
        employeeId: empleadoId,
        dayOfWeek: diaSemana,
        startTime: horaInicio,
        endTime: horaFin,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.schedule.delete({ where: { id } });
  }
}