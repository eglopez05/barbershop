// src/appointments/dto/cancel-appointment.dto.ts
import { IsIn, IsNotEmpty, IsString } from 'class-validator';

export class CancelAppointmentDto {
  @IsString()
  @IsNotEmpty({ message: 'El motivo es obligatorio' })
  motivo: string;

  @IsIn(['REAGENDA', 'REEMBOLSO'], {
    message: 'La solución debe ser REAGENDA o REEMBOLSO',
  })
  solucion: 'REAGENDA' | 'REEMBOLSO';
}