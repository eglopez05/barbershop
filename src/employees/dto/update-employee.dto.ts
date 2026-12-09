// src/employees/dto/update-employee.dto.ts
import { IsBoolean, IsOptional } from 'class-validator';

export class UpdateEmployeeDto {
  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}