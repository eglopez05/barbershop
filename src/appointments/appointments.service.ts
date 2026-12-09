// src/appointments/appointments.service.ts
import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { CancelAppointmentDto } from './dto/cancel-appointment.dto';

@Injectable()
export class AppointmentsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateAppointmentDto) {
    const cliente = await this.prisma.user.findUnique({ where: { id: dto.clienteId } });
    if (!cliente) throw new NotFoundException('El usuario debe estar registrado para reservar');

    const relacion = await this.prisma.employeeService.findUnique({
      where: {
        employeeId_serviceId: {
          employeeId: dto.empleadoId,
          serviceId: dto.servicioId,
        },
      },
      include: { service: true },
    });
    if (!relacion) {
      throw new BadRequestException('El empleado no ofrece este servicio');
    }

    const inicio = new Date(dto.fechaHoraInicio);
    const fin = new Date(inicio.getTime() + relacion.service.durationMinutes * 60000);

    const horarios = await this.prisma.schedule.findMany({
      where: { employeeId: dto.empleadoId, dayOfWeek: inicio.getDay() },
    });
    const horaInicioStr = inicio.toTimeString().slice(0, 5);
    const horaFinStr = fin.toTimeString().slice(0, 5);
    const enHorario = horarios.some((h) => horaInicioStr >= h.startTime && horaFinStr <= h.endTime);
    if (!enHorario) {
      throw new BadRequestException('La hora está fuera del horario del empleado');
    }

    const cruce = await this.prisma.appointment.findFirst({
      where: {
        employeeId: dto.empleadoId,
        status: { not: 'CANCELADA' },
        startAt: { lt: fin },
        endAt: { gt: inicio },
      },
    });
    if (cruce) {
      throw new ConflictException('El empleado ya tiene una reserva en ese horario');
    }

    const precioTotal = relacion.service.price;
    const anticipo10 = Number((precioTotal * 0.1).toFixed(2));

    return this.prisma.appointment.create({
      data: {
        clientId: dto.clienteId,
        employeeId: dto.empleadoId,
        serviceId: dto.servicioId,
        startAt: inicio,
        endAt: fin,
        status: 'PENDIENTE_ANTICIPO',
        totalPrice: precioTotal,
        depositAmount: anticipo10,
      },
    });
  }

  async cancel(id: string, dto: CancelAppointmentDto) {
    const reserva = await this.prisma.appointment.findUnique({ where: { id } });
    if (!reserva) throw new NotFoundException('Reserva no encontrada');

    const horasRestantes = (reserva.startAt.getTime() - Date.now()) / (1000 * 60 * 60);
    if (horasRestantes < 2) {
      throw new BadRequestException('No se puede cancelar con menos de 2 horas de anticipación');
    }

    return this.prisma.appointment.update({
      where: { id },
      data: {
        status: 'CANCELADA',
        cancellationReason: dto.motivo,
        cancellationResolution: dto.solucion,
      },
    });
  }
}