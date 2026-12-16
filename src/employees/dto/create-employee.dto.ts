// src/employees/dto/create-employee.dto.ts
import { IsNotEmpty, IsUUID } from 'class-validator';

export class CreateEmployeeDto {
  @IsUUID()
  @IsNotEmpty()
  usuarioId: string;

}