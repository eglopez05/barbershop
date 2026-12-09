import { IsNotEmpty, IsNumber, IsPositive, IsString, Min } from 'class-validator';

export class CreateServiceDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsNumber()
  @Min(10)
  duracionMin: number;

  @IsNumber()
  @IsPositive()
  precio: number;
}
