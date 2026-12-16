// src/payments/payments.service.ts
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePaymentDto } from './dto/create-payment.dto';

@Injectable()
export class PaymentsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.payment.findMany({ include: { appointment: true } });
  }

  async findOne(id: string) {
    const payment = await this.prisma.payment.findUnique({
      where: { id },
      include: { appointment: true },
    });
    if (!payment) throw new NotFoundException('Pago no encontrado');
    return payment;
  }

  async payDeposit(dto: CreatePaymentDto) {
    const { reservaId, metodoPago } = dto;
    const reserva = await this.prisma.appointment.findUnique({ where: { id: reservaId } });
    if (!reserva) throw new NotFoundException('Reserva no encontrada');
    if (reserva.status !== 'PENDIENTE_ANTICIPO') {
      throw new BadRequestException('La reserva no está pendiente de anticipo');
    }

    const pago = await this.prisma.payment.create({
      data: {
        appointmentId: reservaId,
        amount: reserva.depositAmount,
        type: 'ANTICIPO_10',
        paymentMethod: metodoPago,
      },
    });

    await this.prisma.appointment.update({
      where: { id: reservaId },
      data: { status: 'CONFIRMADA' },
    });

    return pago;
  }


}