// src/appointments/appointments.service.ts
import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { CancelAppointmentDto } from './dto/cancel-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';

@Injectable()
export class AppointmentsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.appointment.findMany({
      include: { client: true, employee: true, service: true },
    });
  }

  async findOne(id: string) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id },
      include: { client: true, employee: true, service: true, payments: true },
    });
    if (!appointment) throw new NotFoundException('Reserva no encontrada');
    return appointment;
  }

  async update(id: string, dto: UpdateAppointmentDto) {
    const { estado } = dto;
    await this.findOne(id);
    return this.prisma.appointment.update({
      where: { id },
      data: { status: estado },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.appointment.delete({ where: { id } });
  }

  async create(dto: CreateAppointmentDto) {
    const { clienteId, empleadoId, servicioId, fechaHoraInicio } = dto;
    const cliente = await this.prisma.user.findUnique({ where: { id: clienteId } });
    if (!cliente) throw new NotFoundException('El usuario debe estar registrado para reservar');

    const relacion = await this.prisma.employeeService.findUnique({
      where: {
        employeeId_serviceId: {
          employeeId: empleadoId,
          serviceId: servicioId,
        },
      },
      include: { service: true },
    });
    if (!relacion) {
      throw new BadRequestException('El empleado no ofrece este servicio');
    }

    const inicio = new Date(fechaHoraInicio);
    const fin = new Date(inicio.getTime() + relacion.service.durationMinutes * 60000);

    const horarios = await this.prisma.schedule.findMany({
      where: { employeeId: empleadoId, dayOfWeek: inicio.getDay() },
    });
    const horaInicioStr = inicio.toTimeString().slice(0, 5);
    const horaFinStr = fin.toTimeString().slice(0, 5);
    const enHorario = horarios.some((h) => horaInicioStr >= h.startTime && horaFinStr <= h.endTime);
    if (!enHorario) {
      throw new BadRequestException('La hora está fuera del horario del empleado');
    }

    const cruce = await this.prisma.appointment.findFirst({
      where: {
        employeeId: empleadoId,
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
        clientId: clienteId,
        employeeId: empleadoId,
        serviceId: servicioId,
        startAt: inicio,
        endAt: fin,
        status: 'PENDIENTE_ANTICIPO',
        totalPrice: precioTotal,
        depositAmount: anticipo10,
      },
    });
  }

  async cancel(id: string, dto: CancelAppointmentDto) {
    const { motivo, solucion } = dto;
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
        cancellationReason: motivo,
        cancellationResolution: solucion,
      },
    });
  }
}