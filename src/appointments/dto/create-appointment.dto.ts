import { IsDateString, IsUUID } from 'class-validator';

export class CreateAppointmentDto {
  @IsUUID()
  clienteId: string;

  @IsUUID()
  empleadoId: string;

  @IsUUID()
  servicioId: string;

  @IsDateString()
  fechaHoraInicio: string;
}
