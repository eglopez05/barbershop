import { IsNotEmpty, IsNumber, IsPositive, IsString, Min } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  @Min(10)
  durationMinutes: number;

  @IsNumber()
  @IsPositive()
  price: number;
}