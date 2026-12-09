// src/payments/payments.service.ts
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePaymentDto } from './dto/create-payment.dto';

@Injectable()
export class PaymentsService {
  constructor(private readonly prisma: PrismaService) {}

  async payDeposit(dto: CreatePaymentDto) {
    const reserva = await this.prisma.appointment.findUnique({ where: { id: dto.reservaId } });
    if (!reserva) throw new NotFoundException('Reserva no encontrada');
    if (reserva.status !== 'PENDIENTE_ANTICIPO') {
      throw new BadRequestException('La reserva no está pendiente de anticipo');
    }

    const pago = await this.prisma.payment.create({
      data: {
        appointmentId: dto.reservaId,
        amount: reserva.depositAmount,
        type: 'ANTICIPO_10',
        paymentMethod: dto.metodoPago,
      },
    });

    await this.prisma.appointment.update({
      where: { id: dto.reservaId },
      data: { status: 'CONFIRMADA' },
    });

    return pago;
  }
}