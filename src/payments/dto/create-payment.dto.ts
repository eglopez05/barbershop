// src/payments/dto/create-payment.dto.ts
import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class CreatePaymentDto {
  @IsUUID()
  reservaId: string;

  @IsString()
  @IsNotEmpty()
  metodoPago: string;
}